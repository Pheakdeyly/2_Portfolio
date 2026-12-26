export type SkillCategory = "frontend" | "languages" | "tools";

export interface Skill {
  name: string;
  percentage: number;
  category: SkillCategory;
  level: string;
  icon: string;
}

export const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "languages", label: "Languages" },
  { id: "tools", label: "Tools & Workflow" },
] as const;

export const skills: Skill[] = [
  {
    name: "HTML",
    percentage: 60,
    category: "frontend",
    level: "Intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "C++",
    percentage: 55,
    category: "languages",
    level: "Intermediate",
    icon: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/ISO_C%2B%2B_Logo.svg/1280px-ISO_C%2B%2B_Logo.svg.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
  },
  {
    name: "CSS",
    percentage: 50,
    category: "frontend",
    level: "Intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Vue.js",
    percentage: 45,
    category: "frontend",
    level: "Learning",
    icon: "https://img.icons8.com/?size=100&id=rY6agKizO9eb&format=png&color=000000",
  },
  {
    name: "JavaScript",
    percentage: 40,
    category: "languages",
    level: "Learning",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Tailwind css",
    percentage: 65,
    category: "frontend",
    level: "Intermediate",
    icon: "https://img.icons8.com/?size=100&id=x7XMNGh2vdqA&format=png&color=000000",
  },
  {
    name: "Git & GitHub",
    percentage: 45,
    category: "tools",
    level: "Learning",
    icon: "https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=000000",
  },
  {
    name: "Bootstrap",
    percentage: 60,
    category: "frontend",
    level: "Proficient",
    icon: "https://img.icons8.com/?size=100&id=PndQWK6M1Hjo&format=png&color=000000",
  },
  {
    name: "Nuxt.js",
    percentage: 50,
    category: "frontend",
    level: "Learning",
    icon: "https://img.icons8.com/?size=100&id=RMPOPCHeTMeF&format=png&color=000000",
  },
];
