"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

/** Trust rules from the Rehabify Learn engine: starting point, weights, thresholds. */
const START = 55;
const OPENS_UP_AT = 60;
const WALKS_OUT_AT = 10;

const LINES = [
  {
    say: "It sounds like a lot is riding on this. What's worrying you most?",
    change: 2 + 8,
    asksWorry: true,
    why: "Open question, and you noticed how he feels",
  },
  {
    say: "What are you worried about?",
    change: 2,
    asksWorry: true,
    why: "Open question",
  },
  {
    say: "Any paraesthesia distal to the malleolus?",
    change: -7,
    reply: "Sorry sir, I don't know what that means.",
    why: "Medical words he doesn't know",
  },
  {
    say: "Forget the match. I don't have all day.",
    change: -12 - 25,
    reply: "Okay sir. Sorry.",
    why: "Dismissive and rude",
  },
] as const;

const OPENING =
  "Good morning. I rolled my ankle in the match yesterday. Please, the final is in three weeks. I have to play.";
const DEFLECT = "It's fine. Just help me get back for the final.";
const SECRET =
  "Honestly? I'm on a sports scholarship. If I miss the final, coach might drop me, and my mum can't pay my fees without it.";
const WALKOUT =
  "Tunde felt you weren't listening. He thanked you politely and hopped out.";

type Turn = { you: string; tunde: string; note: string; secret?: boolean };

export function TrustDemo() {
  const [trust, setTrust] = useState(START);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [ending, setEnding] = useState<"told" | "left" | null>(null);

  const say = (line: (typeof LINES)[number]) => {
    const next = Math.max(0, Math.min(100, trust + line.change));
    const left = next <= WALKS_OUT_AT;
    const told = !left && "asksWorry" in line && next >= OPENS_UP_AT;
    setTrust(next);
    setEnding(left ? "left" : told ? "told" : null);
    setTurn({
      you: line.say,
      tunde: left ? WALKOUT : told ? SECRET : "reply" in line ? line.reply : DEFLECT,
      note: `${line.why}: ${line.change > 0 ? "+" : "−"}${Math.abs(line.change)}`,
      secret: told,
    });
  };

  const restart = () => {
    setTrust(START);
    setTurn(null);
    setEnding(null);
  };

  return (
    <div className="rounded-2xl border p-5 font-pally sm:p-6">
      <div className="flex items-baseline justify-between text-sm">
        <span id="trust-label" className="font-medium">
          Tunde&apos;s trust in you
        </span>
        <span className="text-muted-foreground">{trust} / 100</span>
      </div>
      <div
        role="meter"
        aria-labelledby="trust-label"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={trust}
        className="relative mt-3 h-2 rounded-full bg-muted"
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 motion-reduce:transition-none",
            trust >= OPENS_UP_AT ? "bg-[#00cd0f]" : trust <= 30 ? "bg-red-500" : "bg-amber-400"
          )}
          style={{ width: `${trust}%` }}
        />
        <span
          aria-hidden
          className="absolute -top-1 h-4 w-0.5 bg-foreground"
          style={{ left: `${OPENS_UP_AT}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        At {OPENS_UP_AT} he tells you what he&apos;s hiding. At {WALKS_OUT_AT} he leaves.
      </p>

      <div className="mt-6 min-h-52 space-y-3 sm:min-h-44" aria-live="polite">
        {turn && (
          <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-4 py-2.5 text-sm text-background">
            {turn.you}
          </p>
        )}
        <p
          className={cn(
            "w-fit max-w-[85%] text-sm",
            ending === "left"
              ? "italic text-muted-foreground"
              : "rounded-2xl rounded-bl-md bg-muted px-4 py-2.5",
            turn?.secret && "ring-2 ring-[#00cd0f]"
          )}
        >
          {turn ? turn.tunde : OPENING}
        </p>
        {turn && <p className="text-xs text-muted-foreground">{turn.note}</p>}
      </div>

      {ending ? (
        <button
          type="button"
          onClick={restart}
          className="mt-4 min-h-11 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Start again
        </button>
      ) : (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {LINES.map((line) => (
            <button
              key={line.say}
              type="button"
              onClick={() => say(line)}
              className="min-h-11 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {line.say}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
