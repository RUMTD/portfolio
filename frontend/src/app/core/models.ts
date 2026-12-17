// Ces interfaces sont le miroir TypeScript des DTO Java (ProjectDtos, CompetenceMatrixService).
// Si le contrat de l'API change, c'est ici qu'on le voit en premier.

export type ProjectContext = 'ACADEMIQUE' | 'PERSONNEL' | 'PROFESSIONNEL';

export type TechnologyCategory =
  | 'LANGAGE' | 'BACKEND' | 'FRONTEND' | 'DATA' | 'DEVOPS' | 'QUALITE' | 'SECURITE';

export interface ProjectSummary {
  slug: string;
  title: string;
  tagline: string;
  context: ProjectContext;
  featured: boolean;
  startDate: string | null;
  endDate: string | null;
  technologies: string[];
  blocks: string[];
}

export interface Technology {
  name: string;
  category: TechnologyCategory;
}

export interface CompetenceEvidence {
  code: string;
  label: string;
  blockCode: string;
  evidence: string;
}

export interface ProjectDetail {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  context: ProjectContext;
  startDate: string | null;
  endDate: string | null;
  repositoryUrl: string | null;
  demoUrl: string | null;
  highlights: string[];
  technologies: Technology[];
  competences: CompetenceEvidence[];
}

export interface ProjectRef {
  slug: string;
  title: string;
}

export interface CompetenceCoverage {
  code: string;
  label: string;
  projects: ProjectRef[];
}

export interface CompetenceBlock {
  code: string;
  title: string;
  description: string;
  competences: CompetenceCoverage[];
}
