import CalButton from "@/components/cal-button";
import BlurFade from "@/components/magicui/blur-fade";
import {
  Caption,
  CaseStudyIntro,
  Copy,
  Facts,
  FeatureGrid,
  Heading,
  MyPart,
  StackList,
  WIDE,
} from "@/components/work/case-study";
import { LoopVideo } from "@/components/work/loop-video";
import { TrustDemo } from "@/components/work/trust-demo";
import { REHABIFY } from "@/data/rehabify";
import { LEARN } from "@/data/rehabify-learn";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const TITLE = "Rehabify Learn case study";

export const metadata: Metadata = {
  title: TITLE,
  description: LEARN.summary,
  alternates: { canonical: LEARN.path },
  openGraph: {
    title: TITLE,
    description: LEARN.summary,
    type: "article",
    url: LEARN.path,
    images: [{ url: LEARN.ogImage, width: 1200, height: 630, alt: "A simulated patient in Rehabify Learn" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: LEARN.summary,
    images: [LEARN.ogImage],
  },
};

const PATIENTS = [
  {
    media: LEARN.media.adebayo,
    name: "Mrs Adebayo, 42",
    detail: "Back pain that can't wait",
    label: "A student asks Mrs Adebayo a sensitive question about numbness, and she answers",
  },
  {
    media: LEARN.media.tunde,
    name: "Tunde, 22",
    detail: "An ankle and a secret",
    label: "A student talks to Tunde, a footballer with a sprained ankle",
  },
  {
    media: LEARN.media.okonkwo,
    name: "Mrs Okonkwo, 61",
    detail: "Shoulder pain that isn't",
    label: "Mrs Okonkwo's heart rate and oxygen appear on a monitor as her condition gets worse",
  },
];

export default function RehabifyLearnCaseStudy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: LEARN.summary,
    image: LEARN.ogImage,
    url: `${DATA.url}${LEARN.path}`,
    author: { "@type": "Person", name: DATA.name, url: DATA.url },
  };

  return (
    <main className="space-y-24 pb-16 sm:space-y-32">
      <link rel="preload" as="image" href={LEARN.media.adebayo.poster} fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <BlurFade>
          <CaseStudyIntro
            title={LEARN.title}
            tagline={LEARN.tagline}
            dates={LEARN.dates}
            url={LEARN.url}
          />
        </BlurFade>
        <BlurFade delay={0.1}>
          <div
            className={`-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:gap-10 ${WIDE}`}
            role="group"
            aria-label="Three simulated patients"
          >
            {PATIENTS.map((patient) => (
              <figure key={patient.name} className="w-[68vw] max-w-72 shrink-0 snap-center sm:w-auto sm:max-w-none">
                <LoopVideo
                  {...patient.media}
                  label={patient.label}
                  width={596}
                  height={1290}
                  controls="below"
                  className="rounded-[1.75rem] border"
                />
                <Caption>
                  <span className="block font-medium text-foreground">{patient.name}</span>
                  {patient.detail}
                </Caption>
              </figure>
            ))}
          </div>
        </BlurFade>
      </header>

      <section>
        <Heading>You can&apos;t revise for a frightened patient</Heading>
        <Copy>
          <p>
            Students learn the tests and the anatomy. Then a real person sits down, says
            &ldquo;I&apos;m fine&rdquo; and isn&apos;t. The skill that decides what happens next is
            conversation, and there are few safe places to get it wrong.
          </p>
          <p>
            Rehabify Learn is one. You hold a button and speak. The patient answers out loud, in
            a Nigerian voice, and what they tell you depends on how you treat them.
          </p>
        </Copy>
        <MyPart>
          I led and built it, from the case engine and the voice conversation to the courses,
          exams, protected video and community. The cases are built from published clinical
          guidelines.
        </MyPart>
        <Facts items={LEARN.facts} />
      </section>

      <section>
        <Heading>Trust is a number you can lose</Heading>
        <Copy>
          <p>
            Every patient keeps a private score for how much they trust you. Warmth raises it.
            Jargon and impatience lower it. Some facts stay hidden until it&apos;s high enough, and
            they&apos;re usually the ones that matter.
          </p>
          <p>
            Try it with Tunde. The points and limits here are the real ones. In the app you say
            whatever you like, in your own words.
          </p>
        </Copy>
        <div className="mt-8">
          <TrustDemo />
        </div>
      </section>

      <section>
        <Heading>The AI plays the patient. It doesn&apos;t run the case.</Heading>
        <Copy>
          <p>
            A language model is a great actor and a poor referee. Left in charge, it gives away
            answers and rewards confidence. So the model has two jobs: speak as the patient, and
            report what the student just did.
          </p>
          <p>
            A separate engine on the server decides everything else: which facts come out, how
            trust moves and what the score is. One message can draw out three facts at most, so
            &ldquo;tell me everything&rdquo; doesn&apos;t work.
          </p>
          <p>
            Then I tried to cheat. A message written to trick the model could earn facts nobody
            had asked for. Now a fact only counts when the patient&apos;s own reply contains it.
            I also cut the wait for a reply from 4.5 to 1.6 seconds in testing, with the same facts
            coming out.
          </p>
        </Copy>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-20 ${WIDE}`}>
        <figure className="order-last mx-auto w-full max-w-[19rem] sm:order-first">
          <LoopVideo
            {...LEARN.media.daughter}
            label="A student tells Chiamaka that her mother is having a heart attack, and she asks if she will be okay"
            width={596}
            height={1290}
            controls="below"
            className="rounded-[2rem] border"
          />
        </figure>
        <div>
          <Heading>Then her daughter asks what happened</Heading>
          <Copy>
            <p>
              Mrs Okonkwo is sent in with a frozen shoulder. It&apos;s her heart. If the student
              spots it, the ambulance comes in time.
            </p>
            <p>
              The case doesn&apos;t end there. Her daughter Chiamaka is still in the room, scared,
              and the student has to explain it to her in plain words. That is a clinical skill
              too, so it is scored like one.
            </p>
          </Copy>
        </div>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-20 ${WIDE}`}>
        <div>
          <Heading>A good ending isn&apos;t a pass</Heading>
          <Copy>
            <p>
              Here Tunde made it back for his final, and the student still didn&apos;t pass. The
              plan was right, but the consultation wasn&apos;t good enough yet.
            </p>
            <p>
              Students are scored on their decisions, how they spoke, the clinical note and the
              exercise programme. Writing down a finding they never checked costs marks. They
              leave with a few specific things to do next time.
            </p>
          </Copy>
        </div>
        <figure className="mx-auto w-full max-w-[19rem]">
          <Image
            src={LEARN.media.debrief.poster}
            alt="A debrief showing 83 percent, Not yet, with the outcome for Tunde and three things to do next time"
            width={596}
            height={1290}
            sizes="19rem"
            className="h-auto w-full rounded-[2rem] border"
          />
        </figure>
      </section>

      <section>
        <Heading>A tutor that stays on the lesson</Heading>
        <Copy>
          <p>
            Every lesson has an AI tutor. It answers from that lesson&apos;s transcript and links
            to the moment in the video, so students can check it. It won&apos;t give advice about a
            real patient.
          </p>
          <p>
            Questions a student gets wrong come back after 1, 3, 7, 16 and 35 days, which is when
            they&apos;re about to be forgotten.
          </p>
        </Copy>
        <figure className={`mt-10 ${WIDE}`}>
          <LoopVideo
            {...LEARN.media.tutor}
            label="A student asks the tutor whether a patient should stop when her knee aches, and it answers with a link to the lesson"
            width={1000}
            height={660}
            controls="below"
            className="rounded-2xl border"
          />
          <Caption>Asking about a lesson. Demo student.</Caption>
        </figure>
      </section>

      <section>
        <Heading>Everything around it</Heading>
        <FeatureGrid items={LEARN.more} />
      </section>

      <section>
        <Heading>How it fits together</Heading>
        <StackList items={LEARN.stack} />
        <p className="mt-10 font-pally text-muted-foreground">
          Learn is part of a bigger platform.{" "}
          <Link
            href={REHABIFY.path}
            className="text-foreground underline underline-offset-4"
          >
            Read the Rehabify case study
          </Link>
          .
        </p>
      </section>

      <section className="text-center">
        <h2 className="text-balance font-sans text-3xl tracking-tighter sm:text-5xl">
          Building something people learn from?
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CalButton />
          <a
            href={LEARN.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-zinc-300 px-8 py-3.5 font-pally text-base font-medium transition-colors hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500"
          >
            Visit Rehabify Learn
          </a>
        </div>
      </section>
    </main>
  );
}
