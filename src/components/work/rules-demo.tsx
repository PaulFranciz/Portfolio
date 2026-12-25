"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

const QUESTIONS = [
  { id: "warning", text: "Any warning signs?", options: ["No", "Yes"] },
  { id: "fits", text: "Suits a self-guided plan?", options: ["Yes", "No", "Not sure"] },
  { id: "person", text: "Asked to talk to a person?", options: ["No", "Yes"] },
] as const;

type Answers = Partial<Record<(typeof QUESTIONS)[number]["id"], string>>;

const OUTCOMES = {
  urgent: { name: "Urgent help", dot: "bg-red-500" },
  clinician: { name: "A physiotherapist", dot: "bg-amber-400" },
  guided: { name: "Self-guided plan", dot: "bg-[#00cd0f]" },
};

/** The same order of precedence as the real engine, cut down to three questions. */
function decide(a: Answers): { level: keyof typeof OUTCOMES; why: string } {
  if (a.warning === "Yes")
    return { level: "urgent", why: "A warning sign ends the check at once. No other answer can soften it." };
  if (a.person === "Yes")
    return { level: "clinician", why: "They asked for a person, so they get one." };
  if (!a.warning || !a.fits || !a.person)
    return { level: "clinician", why: "An answer is missing. The engine doesn't guess, so a person looks." };
  if (a.fits === "Not sure")
    return { level: "clinician", why: "The answer is unclear, so a person looks." };
  if (a.fits === "No")
    return { level: "clinician", why: "A self-guided plan doesn't suit them, so a person takes over." };
  return { level: "guided", why: "Every answer is present and clear. This is the only way to get here." };
}

export function RulesDemo() {
  const [answers, setAnswers] = useState<Answers>({});
  const { level, why } = decide(answers);

  return (
    <div className="rounded-2xl border p-5 font-pally sm:p-6">
      <p className="text-sm text-muted-foreground">
        Try it. A three-question version of the rules, not medical advice.
      </p>
      <div className="mt-5 space-y-5">
        {QUESTIONS.map((q) => (
          <fieldset key={q.id}>
            <legend className="text-sm font-medium">{q.text}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {q.options.map((option) => {
                const selected = answers[q.id] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: selected ? undefined : option,
                      }))
                    }
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
                      selected
                        ? "border-foreground bg-foreground text-background"
                        : "hover:bg-muted"
                    )}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="mt-6 min-h-28 border-t pt-5" aria-live="polite">
        <p className="flex items-center gap-2.5 font-sans text-xl">
          <span
            aria-hidden
            className={cn("size-2.5 rounded-full transition-colors", OUTCOMES[level].dot)}
          />
          {OUTCOMES[level].name}
        </p>
        <p className="mt-1.5 text-sm text-muted-foreground">{why}</p>
      </div>
    </div>
  );
}
