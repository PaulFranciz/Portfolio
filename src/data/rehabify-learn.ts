import { CLOUD, loop } from "@/data/rehabify";

export const LEARN = {
  path: "/work/rehabify-learn",
  title: "Rehabify Learn",
  tagline: "Where physio students practise on patients who talk back.",
  summary:
    "A learning platform for physiotherapists and students. They speak to simulated patients, take courses with an AI tutor, sit exams and learn in groups.",
  url: "https://learn.physioaroundme.com",
  dates: "May 2025 - Present",
  ogImage: `${CLOUD}/so_12/c_crop,w_596,h_313,x_0,y_145/c_scale,w_1200,q_auto,f_jpg/v1798240754/portfolio/rehabify/learn-adebayo.jpg`,
  media: {
    tunde: { ...loop("v1798244051", "learn-simulation-sound", 13), sound: true },
    adebayo: { ...loop("v1798244051", "learn-adebayo-sound", 14), sound: true },
    okonkwo: { ...loop("v1798244051", "learn-okonkwo-sound", 8), sound: true },
    daughter: { ...loop("v1798244050", "learn-daughter-sound", 10.5), sound: true },
    tutor: { ...loop("v1798244059", "learn-tutor-sound", 13.5), sound: true },
    debrief: loop("v1798240754", "learn-debrief", 1),
  },
  facts: [
    { value: "3", label: "patients to talk to" },
    { value: "8", label: "habits read in every message" },
    { value: "55", label: "automated tests on the simulator" },
    { value: "35 days", label: "a missed question keeps coming back" },
  ],
  more: [
    {
      name: "The patient writes back",
      detail:
        "After the visit, messages arrive over the following days. Whether Tunde improves depends on the plan the student gave him.",
    },
    {
      name: "Exams with a fair marker",
      detail:
        "AI marks written answers against a physio's guide, and must quote the student's own words for every point. Students can ask a person to re-mark.",
    },
    {
      name: "Video that's hard to copy",
      detail:
        "Paid lessons are encrypted and streamed with short-lived access, with the student's name moving across the picture.",
    },
    {
      name: "Certificates anyone can check",
      detail:
        "Each one has a code and a public page, so an employer can confirm it in seconds.",
    },
    {
      name: "Tools for lecturers",
      detail:
        "Set a case for the class with a due date, build an exam and see how each student is doing.",
    },
    {
      name: "A reason to come back",
      detail:
        "Small groups, live audio rooms, a case of the week, and leaderboards for people, schools and cities.",
    },
  ],
  stack: [
    {
      name: "Web app",
      detail:
        "Next.js, React and TypeScript, on its own subdomain but in the same codebase as Rehabify, so accounts and payments are shared.",
    },
    {
      name: "Case engine",
      detail:
        "One TypeScript file with no dependencies. The same code runs in the browser, on the Convex server and in tests.",
    },
    {
      name: "Voices and AI",
      detail:
        "OpenAI for the conversation, ElevenLabs for the patients' Nigerian voices.",
    },
    {
      name: "Video",
      detail:
        "An encoder on Railway, encrypted files on Cloudflare R2, and a custom player with captions, chapters and a searchable transcript.",
    },
  ],
} as const;
