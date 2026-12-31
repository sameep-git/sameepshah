import { randomBytes, timingSafeEqual } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";

const ENV_FILE = new URL("../.env.local", import.meta.url);
const HOST = "127.0.0.1";
const PORT = 43819;
const PATH = "/spotify/callback";
const redirect = `http://${HOST}:${PORT}${PATH}`;
const { SPOTIFY_CLIENT_ID: clientId, SPOTIFY_CLIENT_SECRET: clientSecret } = process.env;

if (!clientId || !clientSecret) {
  console.error("Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env.local first.");
  process.exit(1);
}

const state = randomBytes(32).toString("hex");
const authorize = new URL("https://accounts.spotify.com/authorize");
authorize.search = new URLSearchParams({
  client_id: clientId,
  response_type: "code",
  redirect_uri: redirect,
  scope: "user-read-currently-playing user-read-recently-played",
  state,
  show_dialog: "true",
}).toString();

const server = createServer(async (request, response) => {
  const callback = new URL(request.url, redirect);
  if (callback.pathname !== PATH) {
    response.writeHead(404).end();
    return;
  }

  const receivedState = Buffer.from(callback.searchParams.get("state") ?? "");
  const expectedState = Buffer.from(state);
  if (receivedState.length !== expectedState.length || !timingSafeEqual(receivedState, expectedState)) {
    response.writeHead(400).end("Invalid authorization state. Open the URL printed by the current command.");
    return;
  }

  clearTimeout(timeout);
  try {
    const code = callback.searchParams.get("code");
    if (!code) throw new Error("Spotify authorization was cancelled.");

    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
    const result = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { Authorization: `Basic ${basic}` },
      body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirect }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!result.ok) throw new Error(`Spotify token exchange returned HTTP ${result.status}.`);
    const { refresh_token: refreshToken } = await result.json();
    if (!refreshToken) throw new Error("Spotify did not return a refresh token.");

    const env = await readFile(ENV_FILE, "utf8");
    const setting = `SPOTIFY_REFRESH_TOKEN=${refreshToken}`;
    const nextEnv = /^SPOTIFY_REFRESH_TOKEN=.*$/m.test(env)
      ? env.replace(/^SPOTIFY_REFRESH_TOKEN=.*$/m, () => setting)
      : `${env.trimEnd()}\n${setting}\n`;
    await writeFile(ENV_FILE, nextEnv);
    response.writeHead(200).end("Spotify connected. You can close this tab.");
    console.log("Updated SPOTIFY_REFRESH_TOKEN in .env.local. Restart the site to use it.");
  } catch (error) {
    response.writeHead(400).end("Spotify could not connect. Check the command output and try again.");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

const timeout = setTimeout(() => {
  console.error("Authorization timed out. Run the command again to reconnect.");
  process.exitCode = 1;
  server.close();
}, 5 * 60_000);

server.on("error", (error) => {
  clearTimeout(timeout);
  console.error(`Could not start the Spotify callback server: ${error.code}`);
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`Add ${redirect} to the Redirect URIs in your Spotify app settings.`);
  console.log(`Then open this URL and approve access:\n${authorize}`);
});
