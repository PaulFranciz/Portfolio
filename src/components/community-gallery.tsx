"use client";

import { cn } from "@/lib/utils";
import { ChevronLeftIcon, ChevronRightIcon, GalleryHorizontalIcon, LayoutGridIcon } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { flushSync } from "react-dom";

interface Props {
  items: readonly {
    title: string;
    dates: string;
    description: string;
    image: string;
    alt: string;
  }[];
}

const BUTTON =
  "inline-flex size-11 items-center justify-center rounded-full border bg-background transition-[background-color,opacity] hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Photos in a carousel (native scrolling, plus mouse drag and arrows) that can switch to a grid. */
export function CommunityGallery({ items }: Props) {
  const scroller = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const goal = useRef<number | null>(null);
  const drag = useRef<{ x: number; left: number; speed: number; lastX: number; lastT: number } | null>(null);
  const [grid, setGrid] = useState(false);
  const [near, setNear] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  /** Scroll positions where a card lines up with the left edge. */
  const stops = useCallback(() => {
    const el = scroller.current!;
    const cards = Array.from(list.current!.children) as HTMLElement[];
    const max = el.scrollWidth - el.clientWidth;
    const all = cards.map((card) => Math.min(max, card.offsetLeft - cards[0].offsetLeft));
    return all.filter((stop, i) => i === 0 || stop > all[i - 1] + 1);
  }, []);

  const halt = useCallback(() => {
    cancelAnimationFrame(frame.current);
    goal.current = null;
    if (scroller.current) scroller.current.style.scrollSnapType = "";
  }, []);

  /** Glide to a position, carrying on at the speed (px/ms) the drag was moving. */
  const glide = useCallback(
    (to: number, speed = 0) => {
      const el = scroller.current!;
      cancelAnimationFrame(frame.current);
      if (reducedMotion()) {
        el.scrollLeft = to;
        halt();
        return;
      }
      goal.current = to;
      el.style.scrollSnapType = "none";
      // A critically damped spring: quick to start, soft to land, never overshoots from rest.
      const stiffness = 0.011;
      const offset = el.scrollLeft - to;
      const pull = speed + stiffness * offset;
      const begin = performance.now();
      const step = (now: number) => {
        const t = Math.max(0, now - begin);
        const left = (offset + pull * t) * Math.exp(-stiffness * t);
        if (t > 150 && Math.abs(left) < 0.4) {
          el.scrollLeft = to;
          halt();
          return;
        }
        el.scrollLeft = to + left;
        frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [halt]
  );

  const move = (direction: 1 | -1) => {
    const from = goal.current ?? scroller.current!.scrollLeft;
    const all = stops();
    const next =
      direction === 1 ? all.find((s) => s > from + 2) : all.reverse().find((s) => s < from - 2);
    if (next !== undefined) glide(next);
  };

  const onPointerDown = (e: PointerEvent) => {
    // Touch and pen already scroll natively, which is smoother than anything done here.
    if (grid || e.pointerType !== "mouse" || e.button !== 0) return;
    halt();
    const el = scroller.current!;
    el.style.scrollSnapType = "none";
    el.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, left: el.scrollLeft, speed: 0, lastX: e.clientX, lastT: e.timeStamp };
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    scroller.current!.scrollLeft = d.left - (e.clientX - d.x);
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) {
      d.speed = d.speed * 0.6 + (-(e.clientX - d.lastX) / dt) * 0.4;
      d.lastX = e.clientX;
      d.lastT = e.timeStamp;
    }
  };

  const onPointerEnd = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const speed = e.timeStamp - d.lastT > 80 ? 0 : d.speed;
    const landing = scroller.current!.scrollLeft + speed * 220;
    const to = stops().reduce((a, b) => (Math.abs(b - landing) < Math.abs(a - landing) ? b : a));
    glide(to, speed);
  };

  const toggle = () => {
    halt();
    const change = () => setGrid((g) => !g);
    const doc = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    if (!doc.startViewTransition || reducedMotion()) return change();
    const root = document.documentElement;
    root.classList.add("gallery-switch");
    const done = () => root.classList.remove("gallery-switch");
    doc.startViewTransition(() => flushSync(change)).finished.then(done, done);
  };

  // Fetch every photo shortly before the section appears, so none is blank mid-swipe.
  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        seen.disconnect();
      },
      { rootMargin: "800px 0px" }
    );
    seen.observe(scroller.current!);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (grid) return;
    const el = scroller.current!;
    const update = () => {
      const start = el.scrollLeft < 4;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      setEdge((now) => (now.start === start && now.end === end ? now : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    el.addEventListener("wheel", halt, { passive: true });
    el.addEventListener("touchstart", halt, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame.current);
      el.removeEventListener("scroll", update);
      el.removeEventListener("wheel", halt);
      el.removeEventListener("touchstart", halt);
      window.removeEventListener("resize", update);
    };
  }, [grid, halt]);

  return (
    <div>
      <div className="mb-4 flex justify-end gap-2">
        {!grid && (
          <>
            <button type="button" aria-label="Previous photo" disabled={edge.start} onClick={() => move(-1)} className={BUTTON}>
              <ChevronLeftIcon className="size-5" />
            </button>
            <button type="button" aria-label="Next photo" disabled={edge.end} onClick={() => move(1)} className={BUTTON}>
              <ChevronRightIcon className="size-5" />
            </button>
          </>
        )}
        <button
          type="button"
          aria-label={grid ? "Show as carousel" : "Show as grid"}
          title={grid ? "Show as carousel" : "Show as grid"}
          onClick={toggle}
          className={BUTTON}
        >
          {grid ? <GalleryHorizontalIcon className="size-5" /> : <LayoutGridIcon className="size-5" />}
        </button>
      </div>
      <div
        ref={scroller}
        role="region"
        aria-label="Community photos"
        tabIndex={grid ? undefined : 0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        className={cn(
          !grid &&
            "-mx-6 cursor-grab [mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_calc(100%-1.5rem),transparent)] snap-x snap-mandatory scroll-px-6 select-none overflow-x-auto overscroll-x-contain rounded-xl [scrollbar-width:none] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        )}
      >
        <ul
          ref={list}
          className={
            grid
              ? "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10"
              : "flex w-max gap-4 px-6 sm:gap-6"
          }
        >
          {items.map((item, i) => (
            <li key={item.title} className={cn(!grid && "w-[min(76vw,26rem)] shrink-0 snap-start")}>
              <Image
                src={item.image}
                alt={item.alt}
                width={720}
                height={720}
                unoptimized
                draggable={false}
                loading={near ? "eager" : "lazy"}
                style={{ viewTransitionName: `gallery-photo-${i}` } as React.CSSProperties}
                className="aspect-square w-full rounded-xl border object-cover"
              />
              <div style={{ viewTransitionName: `gallery-text-${i}` } as React.CSSProperties}>
                <h3 className="pt-3 text-base font-semibold leading-tight font-sans">{item.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground font-pally">{item.dates}</p>
                <p className="mt-2 text-sm text-muted-foreground font-pally">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
