const PHOTO = "https://res.cloudinary.com/dubeogufg/image/upload/c_fill,g_face,ar_1:1,w_192,q_auto,f_auto";

interface Testimonial {
  name: string;
  role: string;
  photo?: string;
  /** Their own words, used with their permission. */
  quote?: string;
  /** What they like most, told in Paul's words. Shown until there is a quote. */
  likes?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Mary Akinwola",
    role: "CEO and co-founder, Rehabify",
    photo: `${PHOTO}/v1792946835/Mary_Akinwola_sjvv0a.jpg`,
    likes: "Mary singles out the automated HMO checks, the 3D exercise library and the camera coach that guides patients at home.",
  },
  {
    name: "Ademola Abass",
    role: "CTO and co-founder, Rehabify",
    photo: `${PHOTO}/v1792946835/Abass_Ademola_gvqglh.jpg`,
    likes:
      "Ademola singles out Rehabify Scribe for clinical notes, the clinic outreach and the simulated patients that students practise on.",
  },
  {
    name: "Lawrence Johnson",
    role: "Founder, Circo Digital Academy",
  },
];
