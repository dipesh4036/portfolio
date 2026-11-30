export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: readonly string[];
  href?: string;
  repoUrl?: string;
}

export const PROJECTS: readonly ProjectItem[] = [];
