import type { SimpleIcon } from "simple-icons";
import {
  siDocker,
  siDigitalocean,
  siExpress,
  siFastapi,
  siFlask,
  siJavascript,
  siJsonwebtokens,
  siLangchain,
  siLanggraph,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siShadcnui,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
} from "simple-icons";

export const TECH_CATEGORIES = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "AI / ML",
  "DevOps",
] as const;

export type TechCategory = (typeof TECH_CATEGORIES)[number];

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, "All">;
  simpleIcon?: SimpleIcon;
  customIcon?: "aws" | "rest-api" | "rag";
  brandColor?: string;
  darkBrandColor?: string;
}

function fromSimpleIcon(
  name: string,
  category: Exclude<TechCategory, "All">,
  icon: SimpleIcon,
  darkBrandColor?: string
): TechItem {
  return {
    name,
    category,
    simpleIcon: icon,
    brandColor: `#${icon.hex}`,
    darkBrandColor: darkBrandColor ?? `#${icon.hex}`,
  };
}

export const TECH_ITEMS: readonly TechItem[] = [
  // Languages (3)
  fromSimpleIcon("TypeScript", "Languages", siTypescript),
  fromSimpleIcon("JavaScript", "Languages", siJavascript),
  fromSimpleIcon("Python", "Languages", siPython),

  // Frontend (4)
  fromSimpleIcon("React", "Frontend", siReact),
  fromSimpleIcon("Next.js", "Frontend", siNextdotjs, "#FAFAFA"),
  fromSimpleIcon("Tailwind CSS", "Frontend", siTailwindcss),
  fromSimpleIcon("Shadcn UI", "Frontend", siShadcnui, "#FAFAFA"),

  // Backend (6)
  fromSimpleIcon("Node.js", "Backend", siNodedotjs),
  fromSimpleIcon("Express.js", "Backend", siExpress, "#FAFAFA"),
  fromSimpleIcon("Flask", "Backend", siFlask),
  fromSimpleIcon("FastAPI", "Backend", siFastapi),
  {
    name: "REST APIs",
    category: "Backend",
    customIcon: "rest-api",
  },
  fromSimpleIcon("JWT", "Backend", siJsonwebtokens, "#FAFAFA"),

  // Databases (5)
  fromSimpleIcon("PostgreSQL", "Databases", siPostgresql),
  fromSimpleIcon("MongoDB", "Databases", siMongodb),
  fromSimpleIcon("Prisma", "Databases", siPrisma, "#FAFAFA"),
  fromSimpleIcon("MySQL", "Databases", siMysql),
  fromSimpleIcon("Supabase", "Databases", siSupabase),

  // AI / ML (3)
  fromSimpleIcon("LangChain", "AI / ML", siLangchain),
  fromSimpleIcon("LangGraph", "AI / ML", siLanggraph),
  {
    name: "RAG",
    category: "AI / ML",
    customIcon: "rag",
  },

  // DevOps (4)
  fromSimpleIcon("Docker", "DevOps", siDocker),
  fromSimpleIcon("Vercel", "DevOps", siVercel, "#FAFAFA"),
  {
    name: "AWS",
    category: "DevOps",
    customIcon: "aws",
    brandColor: "#FF9900",
    darkBrandColor: "#FF9900",
  },
  fromSimpleIcon("DigitalOcean", "DevOps", siDigitalocean),
];
