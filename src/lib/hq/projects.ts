export type FounderId = "adam" | "arsene";

export interface Founder {
  id: FounderId;
  name: string;
  role: string;
}

export interface Project {
  slug: string;
  /** Catalogue number, e.g. "001". */
  number: string;
  name: string;
  /** Set when the name is not English, for correct pronunciation by screen readers. */
  lang?: "fr";
  founder: FounderId;
  category: string;
  status: string;
  /** Percentage completed, 0–100. `null` hides the progress bar (private projects). */
  progress: number | null;
  /** Release date as shown to visitors. */
  release: string;
  description: string;
}

export const FOUNDERS: Record<FounderId, Founder> = {
  adam: { id: "adam", name: "ADAM", role: "Founder & Builder" },
  arsene: { id: "arsene", name: "ARSÈNE", role: "Founder & Builder" },
};

export const PROJECTS = [
  {
    slug: "x-app",
    number: "001",
    name: "X_APP",
    founder: "adam",
    category: "Web Platform",
    status: "In Development",
    progress: 40,
    release: "To be announced",
    description: "Official showcase website and digital ecosystem for X_APP.",
  },
  {
    slug: "futur",
    number: "002",
    name: "FUTUR",
    lang: "fr",
    founder: "arsene",
    category: "Upcoming Project",
    status: "In Development",
    progress: 45,
    release: "1 January 2027",
    description: "A future digital project currently being developed.",
  },
  {
    slug: "saas-pour-debutant",
    number: "003",
    name: "SAAS POUR DÉBUTANT",
    lang: "fr",
    founder: "arsene",
    category: "SaaS / Education",
    status: "In Development",
    progress: 35,
    release: "15 January 2027",
    description: "A SaaS project designed around helping beginners.",
  },
  {
    slug: "3d-civilisation-productivity",
    number: "004",
    name: "3D CIVILISATION PRODUCTIVITY",
    founder: "arsene",
    category: "Productivity",
    status: "In Development",
    progress: 30,
    release: "25 January 2027",
    description: "A productivity experience with a 3D-inspired visual universe.",
  },
  {
    slug: "x-ai-agent",
    number: "005",
    name: "X_AI AGENT",
    founder: "adam",
    category: "Artificial Intelligence",
    status: "Private Business",
    progress: null,
    release: "Place Canceled",
    description: "An AI agent project designed to explore intelligent automation.",
  },
  {
    slug: "breathe",
    number: "006",
    name: "BREATHE",
    founder: "adam",
    category: "Application / Wellness",
    status: "In Development",
    progress: 45,
    release: "1 January 2027",
    description: "A digital application project.",
  },
  {
    slug: "mediation",
    number: "007",
    name: "MÉDIATION",
    lang: "fr",
    founder: "arsene",
    category: "Digital Project",
    status: "In Development",
    progress: 20,
    release: "1 February 2027",
    description: "A project currently in development.",
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof PROJECTS)[number]["slug"];
export type CatalogueProject = Project & { slug: ProjectSlug };

export const projects: readonly CatalogueProject[] = PROJECTS;

export function getProject(slug: string): CatalogueProject | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBy(founder: FounderId): CatalogueProject[] {
  return projects.filter((project) => project.founder === founder);
}

/** Previous and next project, wrapping around the catalogue. */
export function getNeighbours(slug: ProjectSlug) {
  const index = projects.findIndex((project) => project.slug === slug);
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
