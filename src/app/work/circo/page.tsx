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
import { CIRCO } from "@/data/circo";
import { LEARN } from "@/data/rehabify-learn";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Circo Digital Academy case study";

export const metadata: Metadata = {
  title: TITLE,
  description: CIRCO.summary,
  alternates: { canonical: CIRCO.path },
  openGraph: {
    title: TITLE,
    description: CIRCO.summary,
    type: "article",
    url: CIRCO.path,
    images: [{ url: CIRCO.ogImage, width: 1200, height: 630, alt: "The Circo Digital Academy home page" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: CIRCO.summary,
    images: [CIRCO.ogImage],
  },
};

export default function CircoCaseStudy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: CIRCO.summary,
    image: CIRCO.ogImage,
    url: `${DATA.url}${CIRCO.path}`,
    author: { "@type": "Person", name: DATA.name, url: DATA.url },
  };

  return (
    <main className="space-y-24 pb-16 sm:space-y-32">
      <link rel="preload" as="image" href={CIRCO.media.tour.poster} fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header>
        <BlurFade>
          <CaseStudyIntro
            title={CIRCO.title}
            tagline={CIRCO.tagline}
            role="Software Engineer, freelance"
            dates={CIRCO.dates}
            url={CIRCO.url}
          />
        </BlurFade>
        <BlurFade delay={0.1}>
          <div className={`mt-10 ${WIDE}`}>
            <LoopVideo
              {...CIRCO.media.tour}
              label="A tour of Circo Digital Academy: the home page, a practice lesson, mentorship and certificate checking"
              width={1280}
              height={720}
              controls="below"
              className="rounded-2xl border"
            />
          </div>
        </BlurFade>
      </header>

      <section>
        <Heading>I taught there first</Heading>
        <Copy>
          <p>
            Circo teaches software, design and data skills in Calabar and online. In the summer of
            2025 I taught its React Native class. That December I came back to build the platform.
          </p>
          <p>
            A school has more moving parts than a course site. Some students learn in the
            building, some join live, and some study alone at night. They all need lessons, a
            teacher, a way to pay and proof that they finished.
          </p>
        </Copy>
        <MyPart>
          I built the platform with Next.js and Convex: video calls, livestreams, courses,
          payments, roles, certificates, forums and messaging.
        </MyPart>
        <Facts items={CIRCO.facts} />
      </section>

      <section>
        <Heading>Try the lesson before you sign up</Heading>
        <Copy>
          <p>
            &ldquo;Learn to code&rdquo; is easy to say, so the home page shows it. Code types
            itself on the left and a plain button changes on the right, one step at a time.
            Visitors can switch to design or data and see what those lessons feel like too.
          </p>
        </Copy>
        <figure className={`mt-10 ${WIDE}`}>
          <LoopVideo
            {...CIRCO.media.practice}
            label="Code types itself while a button gains colour and movement, then the demo switches to design and data"
            width={1280}
            height={636}
            controls="below"
            className="rounded-2xl border"
          />
          <Caption>The interactive demo on Circo&apos;s home page.</Caption>
        </figure>
      </section>

      <section>
        <Heading>Stuck students need a person</Heading>
        <Copy>
          <p>
            Recorded lessons can&apos;t look at your code. On Circo, a student can book a video
            call from an instructor&apos;s profile and get help with their own work, or join a
            livestream with everyone else.
          </p>
          <p>
            Between calls there are messages and forums. Messaging notices when someone goes
            offline, which matters when the network comes and goes.
          </p>
        </Copy>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-16 ${WIDE}`}>
        <LoopVideo
          {...CIRCO.media.mentorship}
          label="The mentorship page, where a visitor picks the skills they are curious about"
          width={1280}
          height={720}
          controls="below"
          className="rounded-2xl border"
        />
        <div>
          <Heading>For people who don&apos;t know where to start</Heading>
          <Copy>
            <p>
              Many beginners can&apos;t choose a course yet. They tick what interests them, leave a
              phone number, and a mentor calls or sends a WhatsApp message.
            </p>
          </Copy>
        </div>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-16 ${WIDE}`}>
        <div>
          <Heading>A certificate an employer can check</Heading>
          <Copy>
            <p>
              Anyone can edit a PDF. Every Circo certificate carries its own 12-character code, and
              a public page confirms whether it&apos;s real. No account needed.
            </p>
          </Copy>
        </div>
        <LoopVideo
          {...CIRCO.media.verify}
          label="Someone types a sample code into Circo's certificate verification page"
          width={1280}
          height={720}
          controls="below"
          className="order-first rounded-2xl border sm:order-last"
        />
      </section>

      <section>
        <Heading>Everything around it</Heading>
        <FeatureGrid items={CIRCO.more} />
      </section>

      <section>
        <Heading>How it fits together</Heading>
        <StackList items={CIRCO.stack} />
        <p className="mt-10 font-pally text-muted-foreground">
          I also build learning tools for healthcare.{" "}
          <Link href={LEARN.path} className="text-foreground underline underline-offset-4">
            Read the Rehabify Learn case study
          </Link>
          .
        </p>
      </section>

      <section className="text-center">
        <h2 className="text-balance font-sans text-3xl tracking-tighter sm:text-5xl">
          Have a school to put online?
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CalButton />
          <a
            href={CIRCO.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-zinc-300 px-8 py-3.5 font-pally text-base font-medium transition-colors hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500"
          >
            Visit Circo
          </a>
        </div>
      </section>
    </main>
  );
}
