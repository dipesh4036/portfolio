export type StackCategory = "All" | "Languages" | "Frontend" | "Backend" | "Databases" | "DevOps";

export const stackCategories: StackCategory[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "DevOps",
];

export interface StackItem {
  name: string;
  category: Exclude<StackCategory, "All">;
}

export const stackItems: StackItem[] = [
  // Languages
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "SQL", category: "Languages" },
  // Frontend
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Material UI", category: "Frontend" },
  { name: "React Query", category: "Frontend" },
  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "Nest.js", category: "Backend" },
  { name: "FastAPI", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  // Databases
  { name: "PostgreSQL", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "Supabase", category: "Databases" },
  // DevOps
  { name: "Git", category: "DevOps" },
  { name: "GitHub", category: "DevOps" },
  { name: "Vercel", category: "DevOps" },
  { name: "Render", category: "DevOps" },
];
