import { Icons } from "@/components/icons";
import { HomeIcon, BookOpenIcon } from "lucide-react";

export const DATA = {
  name: "Paul Francis",
  initials: "PF",
  url: "https://www.paulfranciz.com",
  location: "Calabar, Cross River State",
  locationLink: "https://maps.app.goo.gl/BgGw4aVoYwKjutUX6",
  description:
    "Software engineer. I build healthcare software that works when the network doesn't.",
  summary:
    "I'm the lead software engineer at Rehabify, a physiotherapy platform with more than 500 people and over 200 completed sessions. Clinics now subscribe to it too. I work across the whole product, from the interface to the backend, payments and AI. I studied biochemistry, so building for healthcare feels like home.",
  avatarUrl: "/paul.webp",
  skills: [
    {
      area: "Frontend",
      items: ["TypeScript", "Next.js", "React", "React Native", "Tailwind CSS", "Framer Motion"],
    },
    {
      area: "Backend",
      items: ["Convex", "Python", "Postgres", "Redis", "Clerk", "Paystack", "Sanity"],
    },
    {
      area: "AI and voice",
      items: ["OpenAI", "ElevenLabs", "WhatsApp assistants"],
    },
    {
      area: "3D and motion",
      items: ["Three.js", "MediaPipe", "Blender"],
    },
    {
      area: "Shipping",
      items: ["Vercel", "Railway", "Cloudflare", "Docker", "Playwright", "Git", "Figma"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: BookOpenIcon, label: "Blog" },
  ],
  contact: {
    email: "paul@paulfranciz.com",
    tel: "+2347061188005",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/paulfranciz",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/paulfranciz",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Paul_Franciz",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "pauledet339@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  work: [
    {
      company: "RehabifyHealth",
      badges: [],
      href: "https://physioaroundme.com",
      location: "Remote",
      title: "Lead Software Engineer",
      logoUrl: "/Rehabify.jpeg",
      start: "August 2024",
      end: "Present",
      description:
        "I lead engineering on Rehabify, a physiotherapy platform for patients, physiotherapists, clinics and HMOs. It runs on Next.js and Convex, with Clerk for sign-in and Paystack for payments. I've built a WhatsApp assistant that matches patients with a physiotherapist, a camera coach that counts exercise reps on the phone, a scribe that drafts clinical notes from the conversation, and an offline mode for home visits with no signal.",
    },
    {
      company: "Circo Digital Academy",
      href: "https://www.circodigitalacademy.com",
      badges: ["Freelance"],
      location: "Calabar, Nigeria",
      title: "Software Engineer",
      logoUrl: "/circo.jpeg",
      start: "Dec 2025",
      end: "Jan 2026",
      description:
        "Built a comprehensive ed-tech platform using Next.js and Convex, featuring real-time video calls, livestreaming, Paystack payments, role-based access control, certificate generation, forums, and an in-app messaging system with offline detection.",
    },
    {
      company: "Rehabify Learn",
      badges: [],
      href: "https://learn.physioaroundme.com",
      location: "Remote",
      title: "Lead Software Engineer",
      logoUrl: "/Rehabify.jpeg",
      start: "May 2025",
      end: "Present",
      description:
        "I led and built Rehabify Learn, first as a standalone Next.js and Sanity app and now as part of the main Rehabify platform. It teaches physiotherapists through video courses, exams, certificates and simulated patients they can talk to.",
    },
    {
      company: "Goshen Physiotherapy",
      href: "https://www.goshenphysiotherapyng.org",
      badges: ["Freelance"],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/goshen-logo.webp",
      start: "Dec 2025",
      end: "Apr 2026",
      description:
        "I built the clinic's website with Next.js. Patients can see the services, book an appointment and read the health blog.",
    },
    {
      company: "Jami (formerly Nextbud)",
      href: "https://myjami.app",
      badges: [],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/jami.webp",
      start: "Aug 2024",
      end: "Jan 2025",
      description:
        "I contributed to the core infrastructure and led development of the original landing page and admin dashboard in Next.js. The dashboard showed live data as it changed. I worked with the design team on accessibility, and used lazy loading and code splitting to make it load faster.",
    },
    {
      company: "Circo Digital Academy",
      href: "https://www.circodigitalacademy.com",
      badges: ["Contract"],
      location: "Calabar, Nigeria",
      title: "React Native Instructor",
      logoUrl: "/circo.jpeg",
      start: "June 2025",
      end: "Aug. 2025",
      description:
        "Delivered comprehensive React Native training to aspiring mobile developers, covering core concepts including component architecture, state management, navigation, and native module integration. Designed and implemented hands-on curriculum with real-world projects, enabling students to build production-ready cross-platform mobile applications. Mentored students through the complete app development lifecycle from ideation to deployment.",
    },
  ],
  education: [
    {
      school: "Scrimba",
      href: "https://v2.scrimba.com",
      degree: "Software Engineering",
      logoUrl: "/scrimba_logo.jpeg",
      start: "2022",
      end: "2023",
    },
    {
      school: "University of Calabar",
      href: "https://unical.edu.ng",
      degree: "Bachelor's Degree of Biochemistry",
      logoUrl: "/unical.webp",
      start: "2019",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Goshen Physiotherapy",
      href: "https://www.goshenphysiotherapyng.org",
      dates: "Dec 2025 - Apr 2026",
      active: true,
      description:
        "A website for a physiotherapy clinic. Patients can see the services, book an appointment and read the health blog.",
      technologies: [
        "Next.js",
        "TypeScript",
        "TailwindCSS",
        "Shadcn UI",
        "Framer Motion",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.goshenphysiotherapyng.org",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/dzrnkgvts/video/upload/so_0.5,w_960,q_auto,f_auto/v1765635263/Goshen_t4kumd.jpg",
      video:
        "https://res.cloudinary.com/dzrnkgvts/video/upload/q_auto,f_mp4,w_960,c_limit/v1765635263/Goshen_t4kumd.mp4",
    },
    {
      title: "Jami (formerly Nextbud)",
      href: "https://myjami.app",
      dates: "Aug 2024 - Jan 2025",
      active: true,
      description:
        "A personal local agent for people settling into a new city. Tell Jami what you need and it finds trusted local help, jobs, places and people. I contributed to the core infrastructure.",
      technologies: [
        "Next.js",
        "Typescript",
        "Redux",
        "TailwindCSS",
        "Firebase",
        "Shadcn UI",
        "SaaS",
      ],
      links: [
        {
          type: "Website",
          href: "https://myjami.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/dubeogufg/video/upload/so_3.9,q_auto,f_jpg/v1798241085/portfolio/jami/jami-landing-2026.jpg",
      video:
        "https://res.cloudinary.com/dubeogufg/video/upload/v1798241085/portfolio/jami/jami-landing-2026.mp4",
    },
  ],
  community: [
    {
      title: "Teaching React Native",
      dates: "Summer 2025",
      description: "I taught mobile development in person at Circo Digital Academy.",
      image: "/community/teaching.webp",
      alt: "Paul pointing at code on a screen while teaching a React Native class",
    },
    {
      title: "Hackathon judge",
      dates: "November 2025",
      description: "I was one of the judges at the Circo Digital Academy Hackathon.",
      image: "/community/hackathon-judge.webp",
      alt: "Paul and another man presenting a certificate to a hackathon participant",
    },
    {
      title: "Orange Internship judge",
      dates: "August 2026",
      description: "I was one of four judges at Circo's Product Demo Day for its July interns.",
      image: "/community/demo-day-judge.webp",
      alt: "Circo's Product Demo Day poster showing its four judges, including Paul Francis",
    },
    {
      title: "Tech Conference Calabar",
      dates: "Calabar, Nigeria",
      description: "I joined other builders at the city's tech conference.",
      image: "/community/tech-conference.webp",
      alt: "Paul in a Nigeria football shirt in front of the conference backdrop",
    },
  ],
  hackathons: [
    {
      title: "Cowrywise Campus Ambassador",
      dates: "Community Engagement",
      location: "Calabar, Nigeria",
      description:
        "I introduced students to financial literacy and digital finance tools.",
      image:
        "/cowrywise.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
  ]
} as const;
