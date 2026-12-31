"use client";

import { useEffect, useState } from "react";
import { Headphones } from "lucide-react";

export default function NowPlaying({ fallback }) {
  const [playback, setPlayback] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer;

    async function refresh() {
      if (!document.hidden) {
        try {
          const response = await fetch("/api/spotify", { signal: controller.signal });
          if (!response.ok) throw new Error("Playback unavailable");
          setPlayback(await response.json());
        } catch {
          if (!controller.signal.aborted) {
            setPlayback((previous) => previous?.track ? { ...previous, status: "recent" } : null);
          }
        }
      }

      if (!controller.signal.aborted) timer = setTimeout(refresh, 30_000);
    }

    refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  const track = playback?.track;
  const title = track?.name ?? fallback?.title;
  if (!title) return null;

  const artist = track?.artists ?? fallback?.artist;
  const url = track ? track.url : fallback?.url;
  const label = track
    ? playback.status === "playing" ? "Now playing" : "Recently played"
    : "Listening pick";

  return (
    <div className="flex max-w-sm items-start gap-3 border-t border-current/20 pt-3">
      <Headphones aria-hidden="true" size={18} className="mt-1 shrink-0" />
      <div className="min-w-0">
        <p className="mb-1 text-xs [font-family:var(--font-suse-mono),monospace]">{label}</p>
        {url ? (
          <a href={url} className="font-semibold underline decoration-current/40 underline-offset-3 hover:decoration-current">
            {title}
          </a>
        ) : <p className="font-semibold">{title}</p>}
        {artist && <p className="text-sm">{artist}</p>}
      </div>
    </div>
  );
}
