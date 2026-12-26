import { ArrowLeftIcon, ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";

/** Shared layout pieces for the case study pages. */

/** Lets media run wider than the text column on large screens. */
export const WIDE = "lg:-mx-40";

export function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-balance font-sans text-2xl tracking-tight sm:text-3xl">
      {children}
    </h2>
  );
}

export function Copy({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 space-y-4 text-pretty font-pally leading-relaxed text-muted-foreground">
      {children}
    </div>
  );
}

export function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="mt-3 text-center font-pally text-sm text-muted-foreground">
      {children}
    </figcaption>
  );
}

export function MyPart({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 border-l-2 border-foreground pl-5 font-pally sm:pl-6">
      <h3 className="text-base font-medium">My part</h3>
      <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

export function Facts({ items }: { items: readonly { value: string; label: string }[] }) {
  return (
    <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
      {items.map((fact) => (
        <div key={fact.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="font-pally text-sm text-muted-foreground">{fact.label}</dt>
          <dd className="font-sans text-3xl tracking-tight">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Item = { name: string; detail: string };

export function FeatureGrid({ items }: { items: readonly Item[] }) {
  return (
    <dl className="mt-8 grid gap-x-10 gap-y-8 font-pally sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.name}>
          <dt className="font-medium">{item.name}</dt>
          <dd className="mt-1 text-pretty text-muted-foreground">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function StackList({ items }: { items: readonly Item[] }) {
  return (
    <dl className="mt-6 divide-y border-y font-pally">
      {items.map((part) => (
        <div key={part.name} className="grid gap-1 py-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
          <dt className="font-medium">{part.name}</dt>
          <dd className="text-pretty text-muted-foreground">{part.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseStudyIntro({
  title,
  tagline,
  role = "Lead Software Engineer",
  dates,
  url,
}: {
  title: string;
  tagline: string;
  role?: string;
  dates: string;
  url: string;
}) {
  return (
    <>
      <Link
        href="/"
        className="-mt-4 inline-flex min-h-11 items-center gap-1.5 font-pally text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        Home
      </Link>
      <h1 className="mt-3 sm:mt-6 font-sans text-4xl tracking-tighter sm:text-6xl">{title}</h1>
      <p className="mt-4 max-w-lg text-pretty font-pally text-lg sm:text-xl">{tagline}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-pally text-sm text-muted-foreground">
        <span>{role}</span>
        <span>{dates}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground"
        >
          {url.replace("https://", "")}
          <ArrowUpRightIcon className="size-3.5" />
        </a>
      </div>
    </>
  );
}
