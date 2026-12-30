/** Site-wide constants for the Adam × Arsène headquarters. */

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const hq = {
  name: "ADAM × ARSÈNE",
  title: "ADAM × ARSÈNE — We don’t follow. We build.",
  description:
    "Two minds. One vision. Multiple projects. The digital headquarters of Adam and Arsène, building the next generation of digital products.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionHost ? `https://${productionHost}` : "http://localhost:3000"),
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/", section: "home" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "Founders", href: "/#founders", section: "founders" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

interface ContactChannel {
  label: string;
  /** Text shown to visitors. `null` renders the "to be announced" placeholder. */
  value: string | null;
  /** Full link (`mailto:`, `https://`…). `null` while the channel is not open. */
  href: string | null;
}

/**
 * Contact channels. Fill in `value` and `href` when they are ready: the placeholder turns into a link,
 * and the contact button starts pointing at the first channel that has an `href`.
 */
export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  { label: "Email", value: "Adamzaouali77@gmail.com", href: "mailto:Adamzaouali77@gmail.com" },
  { label: "Phone", value: "+352 61 753 151", href: "tel:+35261753151" },
  { label: "Social", value: null, href: null },
];
