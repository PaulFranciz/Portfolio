import { LoopVideo } from "@/components/work/loop-video";
import { CIRCO } from "@/data/circo";
import { REHABIFY } from "@/data/rehabify";
import { LEARN } from "@/data/rehabify-learn";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

const WORK = [
  {
    ...REHABIFY,
    media: REHABIFY.media.coach,
    label: "Rehabify's camera coach counting sit-to-stand reps on a 3D figure",
  },
  {
    ...LEARN,
    media: LEARN.media.adebayo,
    label: "A student speaking to a simulated patient in Rehabify Learn",
  },
  {
    ...CIRCO,
    media: CIRCO.media.tour,
    label: "A tour of the Circo Digital Academy platform",
  },
];

export function FeaturedWork() {
  return (
    <div className="space-y-6">
      {WORK.map((work) => (
        <Link
          key={work.path}
          href={work.path}
          className="group block overflow-hidden rounded-2xl border transition-colors hover:border-foreground/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          <LoopVideo
            {...work.media}
            label={work.label}
            width={960}
            height={720}
            controls="none"
            className="aspect-[4/3] [&>video]:h-full [&>video]:object-cover [&>video]:object-top"
          />
          <div className="space-y-2 p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-sans">{work.title}</h3>
              <span className="shrink-0 font-pally text-xs tabular-nums text-muted-foreground sm:text-sm">
                {work.dates}
              </span>
            </div>
            <p className="text-pretty font-pally text-sm text-muted-foreground">
              {work.summary}
            </p>
            <p className="inline-flex items-center gap-1.5 pt-1 font-pally text-sm font-medium">
              Read the case study
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
