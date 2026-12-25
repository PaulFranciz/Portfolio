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
  dates: "Aug 2024 - Present",
  ogImage: `${CLOUD}/so_7.5,c_fill,w_1200,h_630,q_auto,f_jpg/v1798237564/portfolio/rehabify/camera-coach.jpg`,
  film: {
    src: `${CLOUD}/Rehabify_Launch_Film_16x9_t6cbda.mp4`,
    poster: `${CLOUD}/so_65,w_1280,q_auto,f_auto/Rehabify_Launch_Film_16x9_t6cbda.jpg`,
  },
  media: {
    coach: loop("v1798237564", "camera-coach", 7.5),
    joy: loop("v1798237565", "joy-care-check", 1),
    learn: loop("v1798237567", "learn-simulation", 13),
    hmo: loop("v1798240424", "hmo-portal", 4),
    offline: loop("v1798237569", "offline-sync", 12),
  },
  facts: [
    { value: "500+", label: "people using Rehabify" },
    { value: "200+", label: "sessions completed" },
    { value: "78", label: "exercises built in 3D" },
    { value: "<24 hrs", label: "usual time to a match" },
  ],
  more: [
    {
      name: "Notes that write themselves",
      detail:
        "With the patient's consent, Scribe listens to the session and drafts the clinical note and care plan. The physio checks and signs. In pilot.",
    },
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
      name: "Motion",
      detail:
        "Blender for authoring, Three.js for playback, and MediaPipe for pose tracking inside the browser.",
    },
  ],
} as const;
