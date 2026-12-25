import { CLOUD } from "@/data/rehabify";

const clip = (version: string, name: string, posterAt: number) => ({
  src: `${CLOUD}/${version}/portfolio/circo/${name}.mp4`,
  poster: `${CLOUD}/so_${posterAt},q_auto,f_auto/${version}/portfolio/circo/${name}.jpg`,
});

export const CIRCO = {
  path: "/work/circo",
  title: "Circo Digital Academy",
  tagline: "A tech school in Calabar, online in 19 days.",
  summary:
    "A platform for a tech school that teaches in person and online. Students take courses, book video calls with instructors, join livestreams, pay and earn certificates anyone can check.",
  url: "https://www.circodigitalacademy.com",
  dates: "Dec 2025 - Jan 2026",
  ogImage: `${CLOUD}/so_1.5,c_fill,w_1200,h_630,q_auto,f_jpg/v1798241989/portfolio/circo/circo-tour.jpg`,
  media: {
    tour: clip("v1798241989", "circo-tour", 1.5),
    practice: clip("v1798241988", "circo-practice", 5.8),
    mentorship: clip("v1798241989", "circo-mentorship", 1),
    verify: clip("v1798241988", "circo-verify", 2.5),
  },
  facts: [
    { value: "19 days", label: "from start to finish" },
    { value: "3", label: "ways to learn: in person, live or alone" },
    { value: "3", label: "lessons to try on the home page" },
    { value: "12", label: "characters to check a certificate" },
  ],
  more: [
    {
      name: "Paying in naira",
      detail: "Students pay for courses and training through Paystack.",
    },
    {
      name: "Instructor profiles",
      detail:
        "Each verified instructor has a page with their skills, past work and a button to book a call.",
    },
    {
      name: "The right access",
      detail: "What someone can see and do depends on their role.",
    },
    {
      name: "Community",
      detail: "Forums for questions, and private messages for everything else.",
    },
  ],
  stack: [
    {
      name: "Web app",
      detail: "Next.js, TypeScript and Tailwind CSS, with shadcn/ui and Radix for the interface.",
    },
    {
      name: "Backend",
      detail: "Convex for real-time data, Clerk for sign-in and Paystack for payments.",
    },
    {
      name: "Video",
      detail: "Stream for calls and livestreams. Gumlet for recorded lessons.",
    },
    {
      name: "Content",
      detail: "Sanity for editing, ImageKit for images, and Resend with React Email for messages.",
    },
  ],
} as const;
