import { DATA } from "@/data/resume";
import { ArrowLeftIcon, DownloadIcon } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const PDF = "/paul-francis-cv-white.pdf";
const TITLE = "CV";
const DESCRIPTION = `The CV of ${DATA.name}, lead software engineer. View it or download the PDF.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cv" },
  openGraph: { title: `${DATA.name} | CV`, description: DESCRIPTION, url: "/cv", images: ["/share.jpg"] },
};

export default function CvPage() {
  return (
    <main className="pb-16">
      <Link
        href="/"
        className="-ml-1 inline-flex items-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground font-pally"
      >
        <ArrowLeftIcon className="size-4" />
        Home
      </Link>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-sans">My CV</h1>
        <a
          href={PDF}
          download="Paul Francis CV.pdf"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 font-pally"
        >
          <DownloadIcon className="size-4" />
          Download PDF
        </a>
      </div>
      <a href={PDF} target="_blank" aria-label="Open the CV as a PDF" className="mt-8 block">
        <Image
          src="/paul-francis-cv-white.webp"
          alt={`One-page CV of ${DATA.name}. The PDF has the full text.`}
          width={1632}
          height={2112}
          unoptimized
          priority
          className="h-auto w-full rounded-lg border bg-white"
        />
      </a>
    </main>
  );
}
