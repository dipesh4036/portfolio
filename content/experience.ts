export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  monogram: string;
  defaultOpen?: boolean;
  description: string;
  details?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: "Qurious Click",
    // TODO(owner): confirm title and start date
    role: "Software Developer",
    period: "Present",
    monogram: "QC",
    defaultOpen: true,
    description: "Digital agency in Ahmedabad building fast, modern web applications.",
    details: [
      "Building client-facing web platforms and internal tools.",
      "Developing performant APIs and database-backed services.",
    ],
  },
  {
    company: "Lanatus Systems",
    role: "Software Developer",
    period: "Jun 2025 – Jun 2026",
    monogram: "LS",
    defaultOpen: false,
    description: "Worked across multiple client projects in fashion tech, retail management and vehicle services.",
    details: [
      "Built reusable UI components for speed and consistency across teams.",
      "Integrated REST APIs and handled frontend state and data management.",
      "Contributed to e-commerce price scraping and enterprise Q&A initiatives.",
      "Improved performance, responsiveness, and user experience.",
    ],
  },
  {
    company: "KJS Solution",
    role: "Full Stack Developer Intern",
    period: "Mar 2025 – May 2025",
    monogram: "KJ",
    defaultOpen: false,
    description: "Built and maintained responsive frontend interfaces and API integrations.",
    details: [
      "Implemented UI features using React.js and modern CSS.",
      "Integrated RESTful APIs and optimized client data rendering.",
    ],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  institution: "Parul University, Vadodara",
  period: "Dec 2021 – May 2025",
};
