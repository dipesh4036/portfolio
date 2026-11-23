export interface Project {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  featured?: boolean;
  liveUrl?: string;
  codeUrl?: string;
  previewType: "swing" | "breakout" | "futuresnoops" | "autohub" | "supermarket";
}

export const projects: Project[] = [
  {
    slug: "swing",
    title: "Swing",
    // TODO(owner): add a one-line description of what it shows and its stack.
    description: "A personal dashboard for tracking daily metrics, notes, and productivity workflows.",
    stack: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    featured: true,
    liveUrl: "https://swing.dipeshdev.site",
    codeUrl: "https://github.com/dipesh4036/swing",
    previewType: "swing",
  },
  {
    slug: "breakout",
    title: "Breakout",
    description: "NSE/BSE stock screener with candlestick charts, automatic trendline & breakout detection, sector/VCP screeners, and nightly Gemini AI scan with Telegram alerts.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Vercel", "Render"],
    // TODO(owner): add live and code links if public.
    liveUrl: undefined,
    codeUrl: undefined,
    previewType: "breakout",
  },
  {
    slug: "futuresnoops",
    title: "FutureSnoops",
    description: "Figma designs turned into pixel-perfect components with virtualized masonry grid, drag & drop, and infinite scroll via React Query.",
    stack: ["React", "Material UI", "React Query", "lodash"],
    previewType: "futuresnoops",
  },
  {
    slug: "autohub",
    title: "Auto-hub",
    description: "Multi-tenant vehicle maintenance tracking platform with subdomain tenant resolution, responsive tables, filters, and Supabase storage.",
    stack: ["React", "Supabase", "Tailwind CSS", "REST APIs"],
    previewType: "autohub",
  },
  {
    slug: "supermarket",
    title: "SuperMarket Management System",
    description: "Store management system featuring store-wise cash balance tracking, add-record workflows, P&L reporting, and data filtering.",
    stack: ["React", "Tailwind CSS", "Nest.js", "PostgreSQL"],
    previewType: "supermarket",
  },
];
