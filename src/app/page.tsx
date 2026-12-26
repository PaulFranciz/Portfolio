import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { REHABIFY } from "@/data/rehabify";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import CalButton from "@/components/cal-button";
import { FeaturedWork } from "@/components/work/featured-work";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <link rel="preload" as="image" href={REHABIFY.media.coach.poster} fetchPriority="high" />
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 flex justify-between">
            <div className="flex-col flex flex-1 space-y-1.5">
              <BlurFadeText
                as="h1"
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-sans"
                text={`Hi, I'm ${DATA.name.split(" ")[0]} 👋`}
              />
              <BlurFadeText
                as="p"
                className="max-w-[600px] md:text-xl font-pally"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
            </div>
            <BlurFade delay={BLUR_FADE_DELAY}>
              <Avatar className="size-28 border">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>
      <section id="about">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <h2 className="text-xl font-bold font-sans">About</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 4}>
          <Markdown className="prose max-w-full text-pretty font-pally text-sm text-muted-foreground dark:prose-invert">
            {DATA.summary}
          </Markdown>
        </BlurFade>
      </section>
      <section id="featured">
        <div className="flex flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold font-sans">Featured Work</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <FeaturedWork />
          </BlurFade>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold font-sans">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={work.company + work.title}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold font-sans">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold font-sans">Skills</h2>
          </BlurFade>
          <dl className="divide-y divide-border">
            {DATA.skills.map((group, id) => (
              <BlurFade
                key={group.area}
                delay={BLUR_FADE_DELAY * 10 + id * 0.05}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:gap-4"
              >
                <dt className="shrink-0 font-pally text-sm text-muted-foreground sm:w-28">
                  {group.area}
                </dt>
                <dd className="flex flex-wrap gap-1">
                  {group.items.map((skill) => (
                    <Badge key={skill} variant="secondary" className="font-pally">
                      {skill}
                    </Badge>
                  ))}
                </dd>
              </BlurFade>
            ))}
          </dl>
        </div>
      </section>
      <section id="projects">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm font-pally">
                  More Projects
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-sans">
                  Other things I&apos;ve worked on
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-pally">
                  A clinic&apos;s website and an app for people new to a city.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
            {DATA.projects.map((project, id) => (
              <BlurFade
                key={project.title}
                delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              >
                <ProjectCard
                  href={project.href}
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="hackathons">
        <div className="space-y-12 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 13}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm font-pally">
                  Community
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-sans">
                  Beyond code
                </h2>
              </div>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
              {DATA.community.map((item) => (
                <li key={item.title}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={720}
                    height={720}
                    unoptimized
                    className="aspect-square w-full rounded-xl border object-cover"
                  />
                  <h3 className="mt-3 text-base font-semibold leading-tight font-sans">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground font-pally">{item.dates}</p>
                  <p className="mt-2 text-sm text-muted-foreground font-pally">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 14}>
            <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
              {DATA.hackathons.map((project, id) => (
                <BlurFade
                  key={project.title + project.dates}
                  delay={BLUR_FADE_DELAY * 15 + id * 0.05}
                >
                  <HackathonCard
                    title={project.title}
                    description={project.description}
                    location={project.location}
                    dates={project.dates}
                    image={project.image}
                    links={project.links}
                  />
                </BlurFade>
              ))}
            </ul>
          </BlurFade>
        </div>
      </section>
      <section id="contact">
        <div className="grid items-center justify-center gap-4 px-4 text-center md:px-6 w-full py-12">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <div className="space-y-6">
              <div className="inline-block rounded-lg bg-foreground text-background px-3 py-1 text-sm font-pally">
                Contact
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-sans">
                Get in Touch
              </h2>
              <p className="mx-auto max-w-[500px] text-muted-foreground md:text-lg font-pally">
                Have a project in mind or just want to chat? I&apos;d love to hear from you.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <CalButton />
                <Link
                  href="https://wa.me/2347061188005"
                  target="_blank"
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium border-2 border-zinc-300 dark:border-zinc-600 text-zinc-900 dark:text-zinc-100 rounded-full hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-all duration-300 font-pally"
                >
                  Chat on WhatsApp
                </Link>
              </div>

              <p className="text-sm text-muted-foreground font-pally pt-2">
                or email me at{" "}
                <Link
                  href="mailto:paul@paulfranciz.com"
                  className="text-foreground hover:underline transition-colors"
                >
                  paul@paulfranciz.com
                </Link>
              </p>
            </div>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
