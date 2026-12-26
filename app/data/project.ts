export interface PortfolioProject {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  href: string;
  featured: boolean;
}

export const projects: PortfolioProject[] = [
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    description:
      "A responsive portfolio presenting my background, frontend skills, and contact information.",
    category: "Web development",
    technologies: ["Nuxt", "Vue.js", "Tailwind CSS"],
    href: "/",
    featured: true,
  },
];
