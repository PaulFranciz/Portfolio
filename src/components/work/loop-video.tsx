"use client";

import { cn } from "@/lib/utils";
import { PauseIcon, PlayIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Props {
  src: string;
  poster?: string;
  /** What the clip shows, for people who can't see it. */
  label: string;
  width: number;
  height: number;
  className?: string;
  /** Where the buttons sit. "below" keeps them off clips of an app's own screen. */
  controls?: "over" | "below" | "none";
  /** The clip has sound, so offer a Listen button. */
  sound?: boolean;
}

/** The clip people are listening to. Only one plays sound at a time. */
let stopListening: (() => void) | null = null;

/**
 * A muted loop that only downloads and plays while it is on screen. It stays on its poster for
 * people who prefer reduced motion, and can always be paused. Listen starts it again from the
 * beginning with sound, plays it through once, then goes back to the muted loop.
 */
export function LoopVideo({
  src,
  poster,
  label,
  width,
  height,
  className,
  controls = "over",
  sound = false,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [listening, setListening] = useState(false);

  const mute = useRef(() => {
    if (ref.current) ref.current.muted = true;
    if (stopListening === mute.current) stopListening = null;
    setListening(false);
  });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stoppedByUser.current = true;
    }
    const muteThis = mute.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          video.pause();
          muteThis();
        } else if (!stoppedByUser.current) video.play().catch(() => {});
      },
      { threshold: [0, 0.25] }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      if (stopListening === muteThis) stopListening = null;
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stoppedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    if (listening) return mute.current();
    stopListening?.();
    stopListening = mute.current;
    stoppedByUser.current = false;
    video.currentTime = 0;
    video.muted = false;
    setListening(true);
    video.play().catch(() => mute.current());
  };

  const onEnded = () => {
    mute.current();
    ref.current?.play().catch(() => {});
  };

  const over = controls === "over";
  const button = cn(
    "flex h-11 items-center justify-center gap-2 rounded-full font-pally text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    over
      ? "bg-black/60 text-white backdrop-blur hover:bg-black/80 focus-visible:outline-white"
      : "border text-foreground hover:bg-muted focus-visible:outline-foreground"
  );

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
          loop={!listening}
          muted
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={onEnded}
          className="block h-auto w-full"
        />
      </div>
      {controls !== "none" && (
        <div
          className={cn("flex gap-2", over ? "absolute bottom-3 right-3" : "mt-3 justify-center")}
        >
          {sound && (
            <button type="button" onClick={toggleSound} className={cn(button, "px-4")}>
              {listening ? <VolumeXIcon className="size-4" /> : <Volume2Icon className="size-4" />}
              {listening ? "Mute" : "Listen"}
            </button>
          )}
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className={cn(button, "w-11")}
          >
            {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
