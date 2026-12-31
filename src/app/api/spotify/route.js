import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const PLAYER_ENDPOINT = "https://api.spotify.com/v1/me/player";
const CACHE_MS = 25_000;
const ERROR_CACHE_MS = 60_000;

let credentials;
let snapshot;
let pending;
let lastTrack;

async function getCredentials() {
  if (credentials?.expiresAt > Date.now() + 30_000) return credentials;

  const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;
  if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) {
    return null;
  }

  const basic = Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64");
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { Authorization: `Basic ${basic}` },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: credentials?.refreshToken ?? SPOTIFY_REFRESH_TOKEN,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    const needsReconnect = ["invalid_grant", "invalid_client"].includes(payload.error);
    console.warn(`Spotify token refresh returned ${response.status}${needsReconnect ? ". Reconnect the Spotify account." : "."}`);
    if (needsReconnect) return null;
    throw new Error(`Spotify token request returned ${response.status}`);
  }

  const payload = await response.json();
  credentials = {
    accessToken: payload.access_token,
    refreshToken: payload.refresh_token ?? credentials?.refreshToken ?? SPOTIFY_REFRESH_TOKEN,
    expiresAt: Date.now() + (payload.expires_in ?? 3600) * 1000,
    scopes: payload.scope?.split(" "),
  };
  return credentials;
}

async function playback(path, token) {
  const response = await fetch(`${PLAYER_ENDPOINT}/${path}`, {
    headers: { Authorization: `Bearer ${token.accessToken}` },
    cache: "no-store",
    signal: AbortSignal.timeout(5_000),
  });

  if (response.status === 429) {
    const retryAfter = Number(response.headers.get("Retry-After"));
    const error = new Error("Spotify playback is rate limited");
    error.retryMs = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : ERROR_CACHE_MS;
    throw error;
  }

  if (response.status === 401) {
    credentials.expiresAt = 0;
  }

  return response.status === 200 ? response.json() : null;
}

function describeTrack(item) {
  if (!item?.name || item.is_local) return null;
  return {
    name: item.name,
    artists: (item.artists ?? []).map((artist) => artist.name).join(", "),
    url: item.external_urls?.spotify ?? null,
  };
}

async function refreshSnapshot() {
  let data = { status: "unavailable", track: null };
  let ttl = CACHE_MS;

  try {
    const token = await getCredentials();
    if (!token) {
      ttl = ERROR_CACHE_MS;
    } else {
      const current = await playback("currently-playing", token);
      const currentTrack = describeTrack(current?.item);

      if (currentTrack) {
        lastTrack = currentTrack;
        data = { status: current.is_playing ? "playing" : "recent", track: currentTrack };
      } else {
        const canReadHistory = !token.scopes || token.scopes.includes("user-read-recently-played");
        const history = canReadHistory ? await playback("recently-played?limit=1", token) : null;
        const recentTrack = describeTrack(history?.items?.[0]?.track) ?? lastTrack;
        if (recentTrack) data = { status: "recent", track: recentTrack };
      }
    }
  } catch (error) {
    console.warn(`Spotify playback unavailable: ${error.name}`);
    ttl = Math.max(ERROR_CACHE_MS, error.retryMs ?? 0);
    if (lastTrack) data = { status: "recent", track: lastTrack };
  }

  snapshot = { data, expiresAt: Date.now() + ttl };
  return data;
}

export async function GET() {
  let data = snapshot?.data;
  if (!snapshot || snapshot.expiresAt <= Date.now()) {
    pending ??= refreshSnapshot().finally(() => { pending = null; });
    data = await pending;
  }

  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
}
