export const CLOUD = "https://res.cloudinary.com/dubeogufg/video/upload";

/** A short silent loop on Cloudinary, with a still from the same file as its poster. */
export const loop = (version: string, name: string, posterAt: number) => ({
  src: `${CLOUD}/${version}/portfolio/rehabify/${name}.mp4`,
  poster: `${CLOUD}/so_${posterAt},q_auto,f_auto/${version}/portfolio/rehabify/${name}.jpg`,
});

export const REHABIFY = {
  path: "/work/rehabify",
  title: "Rehabify",
  tagline: "Physiotherapy that keeps going after the appointment ends.",
  summary:
    "A physiotherapy platform for patients, physios, clinics and HMOs. It starts with a WhatsApp chat, coaches exercises through the phone camera, and keeps working when the network drops.",
  url: "https://physioaroundme.com",
  dates: "Aug 2023 - Present",
  ogImage: `${CLOUD}/so_7.5,c_fill,w_1200,h_630,q_auto,f_jpg/v1798237564/portfolio/rehabify/camera-coach.jpg`,
  film: {
    src: `${CLOUD}/Rehabify_Launch_Film_16x9_t6cbda.mp4`,
    poster: `${CLOUD}/so_65,w_1280,q_auto,f_auto/Rehabify_Launch_Film_16x9_t6cbda.jpg`,
  },
  media: {
    squat: { ...loop("v1798245190", "mini-squat-3d-sound", 7.3), sound: true },
    scribe: { ...loop("v1798244052", "scribe-sound", 15), sound: true },
    coach: { ...loop("v1798244051", "camera-coach-sound", 7.5), sound: true },
    joy: { ...loop("v1798244051", "joy-care-check-sound", 1), sound: true },
    learn: { ...loop("v1798244051", "learn-simulation-sound", 13), sound: true },
    hmo: loop("v1798240424", "hmo-portal", 4),
    offline: { ...loop("v1798244053", "offline-sync-sound", 12), sound: true },
  },
  facts: [
    { value: "500+", label: "people using Rehabify" },
    { value: "200+", label: "sessions completed" },
    { value: "78", label: "exercises built in 3D" },
    { value: "<24 hrs", label: "usual time to a match" },
  ],
  safety: [
    {
      name: "Video stays on the phone",
      detail:
        "The camera coach tracks movement on the device. Only the rep count, scores and a stick figure are sent.",
    },
    {
      name: "Names come out first",
      detail:
        "Scribe removes names before the AI writes a note, and the audio isn't kept.",
    },
    {
      name: "A physio has the last word",
      detail:
        "AI drafts the note, the exercises and the care plan. Nothing reaches the patient until the physio approves it.",
    },
    {
      name: "Rules decide, not AI",
      detail:
        "For insurers, a rules engine picks the level of care and records why. Anything unclear goes to a physio.",
    },
    {
      name: "Insurers see totals, not people",
      detail:
        "They never see one member's answers, and any figure about fewer than 10 people is hidden.",
    },
    {
      name: "Built around Nigeria's data law",
      detail:
        "I'm Rehabify's Data Protection Officer under the Nigeria Data Protection Act. I built the tools to record consent, export a person's data and erase it.",
    },
  ],
  more: [
    {
      name: "Safer home visits",
      detail:
        "The patient's door code proves the right physio arrived. If a visit runs over and the physio doesn't answer, the care team is alerted.",
    },
    {
      name: "A whole clinic, run from one place",
      detail:
        "Bookings, waitlists, packages, staff pay, HMO claims and reports, with each patient's record private to the clinic.",
    },
    {
      name: "Family in the loop",
      detail:
        "Someone can book, pay and follow progress for a parent, with only the access that parent allows.",
    },
    {
      name: "Voice notes, both ways",
      detail:
        "Send Joy a voice note on WhatsApp and she replies with one.",
    },
    {
      name: "An API for partners",
      detail:
        "Other health companies can plug in with a self-serve sandbox, SDKs, a booking widget and full docs.",
    },
  ],
  stack: [
    {
      name: "Web app",
      detail:
        "Next.js 15, React 19 and TypeScript on Vercel. One codebase for patients, physios, clinics, HMOs and admins, installable as an app.",
    },
    {
      name: "Backend",
      detail:
        "Convex for real-time data, scheduled jobs and access checks. Clerk for sign-in, Paystack for payments and payouts.",
    },
    {
      name: "Joy",
      detail:
        "A Python service on Railway with Postgres and Redis, connected to WhatsApp. It answers in text or voice notes.",
    },
    {
      name: "Scribe",
      detail:
        "OpenAI for live transcription and the draft. My own checks then drop any measurement that doesn't fit the clinical catalogue.",
    },
    {
      name: "Motion",
      detail:
        "Blender for authoring, Three.js for playback, and MediaPipe for pose tracking inside the browser.",
    },
  ],
} as const;
