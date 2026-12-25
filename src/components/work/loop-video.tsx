"use client";

import { cn } from "@/lib/utils";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  poster?: string;
  /** What the clip shows, for people who can't see it. */
  label: string;
  width: number;
  height: number;
  className?: string;
  /** Where the pause button sits. "below" keeps it off clips of an app's own screen. */
  controls?: "over" | "below" | "none";
}

/**
 * A silent loop that only downloads and plays while it is on screen. It stays on its poster for
 * people who prefer reduced motion, and can always be paused.
 */
export function LoopVideo({
  src,
  poster,
  label,
  width,
  height,
  className,
  controls = "over",
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stoppedByUser.current = true;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!stoppedByUser.current) video.play().catch(() => {});
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stoppedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="relative">
      <div className={cn("overflow-hidden bg-muted", className)}>
        <video
        ref={ref}
        src={src}
        poster={poster || undefined}
        width={width}
        height={height}
        aria-label={label}
        loop
        muted
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full"
      />
      </div>
      {controls !== "none" && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause video" : "Play video"}
          className={cn(
            "flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
            controls === "over"
              ? "absolute bottom-3 right-3 bg-black/60 text-white backdrop-blur hover:bg-black/80 focus-visible:outline-white"
              : "mx-auto mt-3 border text-foreground hover:bg-muted focus-visible:outline-foreground"
          )}
        >
          {playing ? (
            <PauseIcon className="size-4" />
          ) : (
            <PlayIcon className="size-4" />
          )}
        </button>
      )}
    </div>
  );
}
