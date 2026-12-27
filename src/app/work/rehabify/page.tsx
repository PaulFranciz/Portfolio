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
import { RulesDemo } from "@/components/work/rules-demo";
import { REHABIFY } from "@/data/rehabify";
import { LEARN } from "@/data/rehabify-learn";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Rehabify case study";

export const metadata: Metadata = {
  title: TITLE,
  description: REHABIFY.summary,
  alternates: { canonical: REHABIFY.path },
  openGraph: {
    title: TITLE,
    description: REHABIFY.summary,
    type: "article",
    url: REHABIFY.path,
    images: [{ url: REHABIFY.ogImage, width: 1200, height: 630, alt: "Rehabify's camera coach" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: REHABIFY.summary,
    images: [REHABIFY.ogImage],
  },
};

export default function RehabifyCaseStudy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: REHABIFY.summary,
    image: REHABIFY.ogImage,
    url: `${DATA.url}${REHABIFY.path}`,
    author: { "@type": "Person", name: DATA.name, url: DATA.url },
  };

  return (
    <main className="space-y-24 pb-16 sm:space-y-32">
      <link rel="preload" as="image" href={REHABIFY.media.coach.poster} fetchPriority="high" />
      <header>
        <BlurFade>
          <CaseStudyIntro
            title={REHABIFY.title}
            tagline={REHABIFY.tagline}
            dates={REHABIFY.dates}
            url={REHABIFY.url}
          />
        </BlurFade>
        <BlurFade delay={0.1}>
          <figure className={`mt-10 ${WIDE}`}>
            <LoopVideo
              {...REHABIFY.media.coach}
              label="The camera coach tracks a 3D figure standing up from a chair, counts each rep and gives cues such as stand tall, chest up"
              width={960}
              height={720}
              className="rounded-2xl border"
            />
            <Caption>
              The camera coach following a sit-to-stand, shown on Rehabify&apos;s own 3D character.
            </Caption>
          </figure>
        </BlurFade>
      </header>

      <section>
        <Heading>Recovery happens at home, where nobody is watching</Heading>
        <Copy>
          <p>
            A physiotherapist might see you for an hour. The exercises that get you better
            happen in the days between, often from memory, on a mid-range phone with patchy
            data.
          </p>
          <p>
            Rehabify is built for those days. You tell Joy, a WhatsApp assistant, what
            hurts. She matches you with a licensed physiotherapist, and your plan, exercises
            and check-ins stay with you after the visit.
          </p>
          <p>
            I started building in August 2023. An early version ran from 2025, and the full launch
            was in November 2026.
          </p>
        </Copy>
        <MyPart>
          I lead the engineering: the web app, the backend, Joy and the motion work. The
          clinical calls belong to the physiotherapists who founded Rehabify, Mary Akinwola
          and Ademola Abass. My job is to turn their judgement into software that holds up on
          a real phone.
        </MyPart>
        <Facts items={REHABIFY.facts} />
      </section>

      <section>
        <Heading>Privacy and clinical safety</Heading>
        <FeatureGrid items={REHABIFY.safety} />
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-16 ${WIDE}`}>
        <div>
          <Heading>Turn the exercise round and look again</Heading>
          <Copy>
            <p>
              A printed sheet shows one angle. A video shows the angle someone chose. Rehabify has
              78 exercises in 3D, so patients can turn the figure, slow it down and follow a voice
              guide.
            </p>
            <p>
              It has to work on mobile data, so each one downloads as a small 3D file instead of a
              video. The glute bridge is about 600 KB.
            </p>
          </Copy>
        </div>
        <figure>
          <LoopVideo
            {...REHABIFY.media.squat}
            label="A 3D figure in scrubs does a mini squat while someone turns the view to the other side and back"
            width={512}
            height={496}
            controls="below"
            className="rounded-2xl border"
          />
          <Caption>The real 3D player, from Rehabify&apos;s home page.</Caption>
        </figure>
      </section>

      <section>
        <Heading>A coach that runs on the phone</Heading>
        <Copy>
          <p>
            The camera coach needed a definition of a good rep, and I realised it already existed:
            the 3D animation. In the browser, the app plays the 3D clip on a hidden copy of the
            character, measures its joints the way the camera measures yours, and compares the
            two.
          </p>
          <p>
            Pose tracking runs on the device. The video is never uploaded, only the rep count,
            scores and a stick figure for the physio to review.
          </p>
          <p>
            One phone camera isn&apos;t a lab. In testing it read a bent, seated knee about
            20° too straight. So knee targets are set relative to where you start, the app asks
            you to turn side-on when it can&apos;t see well, and it is labelled beta.
          </p>
        </Copy>
      </section>

      <section>
        <Heading>Joy guides. Rules decide.</Heading>
        <Copy>
          <p>
            Health insurers get a video check for their members: Joy, an AI guide, asks about your pain
            and points you to the right care. A language model would be the quick way to make
            that decision. It is also the wrong one, because nobody can audit why it told
            someone to stay home.
          </p>
          <p>
            So I gave the decision to a small rules engine with no AI in it. The same answers
            always give the same result, with the reason recorded. Anything missing or unclear
            goes to a physiotherapist.
          </p>
        </Copy>
        <div className={`mt-10 grid items-center gap-8 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-14 ${WIDE}`}>
          <figure className="mx-auto w-full max-w-[17rem] sm:max-w-none">
            <LoopVideo
              {...REHABIFY.media.joy}
              label="Joy introduces herself as Rehabify's AI guide and says she is not a physiotherapist or a doctor"
              width={460}
              height={992}
              controls="below"
              className="rounded-[2rem] border"
            />
            <Caption>
              Joy says she&apos;s an AI first. Demo build.
            </Caption>
          </figure>
          <RulesDemo />
        </div>
        <figure className="mt-16 text-center">
          <blockquote className="text-balance font-sans text-2xl tracking-tight sm:text-3xl">
            &ldquo;Every decision starts with: would this be good for my patient?&rdquo;
          </blockquote>
          <Caption>
            From{" "}
            <a
              href={`${REHABIFY.url}/about`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Rehabify&apos;s values
            </a>
          </Caption>
        </figure>
      </section>

      <section>
        <Heading>An HMO can run its own programme</Heading>
        <Copy>
          <p>
            An insurer applies online, gets its own portal and uploads a member list. The
            portal makes a private link for each member, and Joy takes it from there: the
            check, the right level of care, then follow-ups on WhatsApp.
          </p>
          <p>
            The insurer watches uptake and recovery live, but never an individual&apos;s
            answers. Any figure about fewer than 10 people is hidden, so nobody can be worked
            out from the totals.
          </p>
          <p>
            One step is deliberately not automatic. The software won&apos;t let an HMO go live
            until the clinical pathway has been signed off by a person.
          </p>
        </Copy>
        <figure className={`mt-10 ${WIDE}`}>
          <LoopVideo
            {...REHABIFY.media.hmo}
            label="The HMO portal: analytics with members by day and where they were sent, a set-up checklist, then member links and roster upload"
            width={1280}
            height={720}
            controls="below"
            className="rounded-2xl border"
          />
          <Caption>
            The HMO portal, shown with a demo organisation and made-up data.
          </Caption>
        </figure>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-20 ${WIDE}`}>
        <figure className="order-last mx-auto w-full max-w-[19rem] sm:order-first">
          <LoopVideo
            {...REHABIFY.media.scribe}
            label="Rehabify Scribe writes down a video call as the physio and patient talk, then drafts the clinical note with the pain score and knee movement it heard"
            width={634}
            height={1296}
            controls="below"
            className="rounded-[2rem] border"
          />
          <Caption>A real run of Scribe with a test patient and recorded voices.</Caption>
        </figure>
        <div>
          <Heading>Scribe writes the note. The physio signs it.</Heading>
          <Copy>
            <p>
              Notes eat into a physio&apos;s day. With the patient&apos;s consent, Rehabify Scribe
              listens to a visit or video call and writes down who said what. Then it drafts the
              note, the home exercises and the care plan.
            </p>
            <p>
              A wrong note is worse than no note, so Scribe isn&apos;t allowed to guess. If the pain
              score never came up, the note says &ldquo;Not stated&rdquo;. It never offers its own
              diagnosis, and anything that sounds urgent goes to the top.
            </p>
            <p>
              Names are removed before the AI writes, the audio isn&apos;t kept, and nothing reaches
              the patient until the physio approves it.
            </p>
            <p>
              Testing it with a full session showed me it was losing the first few seconds while
              the live connection opened. Now that opening is recorded separately and added back.
              Scribe is in pilot.
            </p>
          </Copy>
        </div>
      </section>

      <section>
        <Heading>Offline is a normal Tuesday</Heading>
        <Copy>
          <p>
            Physios visit homes where the signal disappears. The first plan was a separate set
            of offline screens. I dropped it: people shouldn&apos;t have to learn a second app for
            bad days. Instead the same pages open, with an encrypted copy of your data on the phone.
          </p>
          <p>
            Notes and exercise logs wait in a queue and send themselves when the network
            returns. Each carries its own ID, so a retry never saves twice. If a note changed
            somewhere else in the meantime, you see both versions and choose.
          </p>
        </Copy>
        <figure className={`mt-10 ${WIDE}`}>
          <LoopVideo
            {...REHABIFY.media.offline}
            label="Two phones with no internet. The physio's note is marked waiting to send while the patient ticks off exercises, then both sync"
            width={900}
            height={930}
            controls="below"
            className="mx-auto max-w-2xl rounded-2xl border"
          />
          <Caption>
            Physio on the left, patient on the right. Both start with no internet. Demo data.
          </Caption>
        </figure>
      </section>

      <section className={`grid items-center gap-10 sm:grid-cols-2 lg:gap-20 ${WIDE}`}>
        <div>
          <Heading>Practise on Tunde before you meet him</Heading>
          <Copy>
            <p>
              Rehabify Learn lets physiotherapy students hold a real conversation with a
              simulated patient. You speak, Tunde answers in his own voice.
            </p>
            <p>
              He has sprained his ankle three weeks before a final. If you listen well, he
              tells you what he&apos;s really afraid of. If you rush, he doesn&apos;t. Then you
              examine him, explain the plan and get coached on all of it.
            </p>
            <p>
              <Link href={LEARN.path} className="text-foreground underline underline-offset-4">
                Read the Learn case study
              </Link>
            </p>
          </Copy>
        </div>
        <figure className="mx-auto w-full max-w-[19rem]">
          <LoopVideo
            {...REHABIFY.media.learn}
            label="A student speaks to Tunde, an illustrated patient sitting on a treatment table, and he replies in chat"
            width={596}
            height={1290}
            controls="below"
            className="rounded-[2rem] border"
          />
        </figure>
      </section>

      <section>
        <Heading>And that&apos;s not all of it</Heading>
        <FeatureGrid items={REHABIFY.more} />
      </section>

      <section>
        <Heading>How it fits together</Heading>
        <StackList items={REHABIFY.stack} />
      </section>

      <section>
        <Heading>Fast on a bad connection</Heading>
        <Copy>
          <p>
            In the video check, the next clip took 4 to 6 seconds to start after each answer on
            a throttled mobile connection. The app was preparing the playlist but not the video.
          </p>
          <p>
            I switched to small, plain video files and began loading the likely next one while
            the question was still on screen. In a test build on the same throttled connection,
            it started in about a second.
          </p>
        </Copy>
        <div className="mt-8 space-y-4 font-pally text-sm" role="img" aria-label="Wait for the next clip: 4.2 to 5.6 seconds before, 0.9 to 1.0 seconds after">
          {[
            { label: "Before", time: "4.2–5.6 s", width: "100%", bar: "bg-muted-foreground/40" },
            { label: "After", time: "0.9–1.0 s", width: "18%", bar: "bg-foreground" },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex justify-between">
                <span>{row.label}</span>
                <span className="tabular-nums text-muted-foreground">{row.time}</span>
              </div>
              <div className={`mt-2 h-2 rounded-full ${row.bar}`} style={{ width: row.width }} />
            </div>
          ))}
        </div>
      </section>

      <section>
        <Heading>The whole thing in 77 seconds</Heading>
        <figure className={`mt-8 ${WIDE}`}>
          <video
            src={REHABIFY.film.src}
            poster={REHABIFY.film.poster}
            controls
            playsInline
            preload="none"
            width={1920}
            height={1080}
            aria-label="Rehabify launch film"
            className="block h-auto w-full rounded-2xl border bg-black"
          />
        </figure>
        <p className="mt-10 text-pretty font-pally text-muted-foreground">
          Thank you to the clinicians, developers and designers who have worked on Rehabify with me.
        </p>
      </section>

      <section className="text-center">
        <h2 className="text-balance font-sans text-3xl tracking-tighter sm:text-5xl">
          Building something hard?
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CalButton />
          <a
            href={REHABIFY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-zinc-300 px-8 py-3.5 font-pally text-base font-medium transition-colors hover:border-zinc-400 dark:border-zinc-600 dark:hover:border-zinc-500"
          >
            Visit Rehabify
          </a>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </main>
  );
}
