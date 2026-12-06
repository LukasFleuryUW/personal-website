"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import clsx from "clsx";

type Props = {
  src: string;
  poster?: string;
  alt: string;
  hasSound?: boolean;
  fit?: "cover" | "contain";
};

/**
 * A <video> with the native control bar plus a centred play/pause button.
 * The button stays visible while paused and fades out during playback
 * (it reappears on hover/focus).
 * Videos with sound get a clickable sound on/off toggle in the top-right.
 */
export default function VideoBlock({
  src,
  poster,
  alt,
  hasSound,
  fit = "cover",
}: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    setMuted(v.muted);
    setPlaying(!v.paused);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVolume = () => setMuted(v.muted);
    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onPause);
    v.addEventListener("volumechange", onVolume);
    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onPause);
      v.removeEventListener("volumechange", onVolume);
    };
  }, []);

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused || v.ended) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
  };

  return (
    <div className="group absolute inset-0">
      <video
        ref={ref}
        className={clsx(
          "h-full w-full",
          fit === "contain" ? "object-contain" : "object-cover"
        )}
        src={src}
        poster={poster}
        controls
        playsInline
        preload="metadata"
        aria-label={alt}
      />

      <button
        type="button"
        onClick={togglePlay}
        aria-label={playing ? "Pause video" : "Play video"}
        className={clsx(
          "absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-opacity duration-200 hover:border-accent/60 hover:text-accent focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        )}
      >
        {playing ? (
          <Pause className="h-7 w-7" fill="currentColor" />
        ) : (
          <Play className="ml-1 h-7 w-7" fill="currentColor" />
        )}
      </button>

      {hasSound ? (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          className={clsx(
            "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-sm transition-colors",
            muted
              ? "border-white/15 text-ink-muted"
              : "border-accent/40 text-accent"
          )}
        >
          {muted ? (
            <VolumeX className="h-3 w-3" />
          ) : (
            <Volume2 className="h-3 w-3" />
          )}
          sound {muted ? "off" : "on"}
        </button>
      ) : null}
    </div>
  );
}
