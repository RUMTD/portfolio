import { ProjectContext } from './models';

export const CONTEXT_LABEL: Record<ProjectContext, string> = {
  ACADEMIQUE: 'Projet de formation',
  PERSONNEL: 'Projet personnel',
  PROFESSIONNEL: 'Projet en entreprise',
};

const monthFormat = new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric' });

/** "mars 2026", "déc. 2026 – en cours"... */
export function formatPeriod(start: string | null, end: string | null): string {
  const f = (d: string) => monthFormat.format(new Date(d));
  if (start && !end) return `${f(start)} – en cours`;
  if (start && end) return `${f(start)} – ${f(end)}`;
  if (end) return f(end);
  return '';
}

/** Une couleur par bloc RNCP. Les teintes réelles sont dans styles.css (--bc01...), une version par thème. */
export const BLOCK_COLOR: Record<string, string> = {
  BC01: 'var(--bc01)', // architecture : indigo
  BC02: 'var(--bc02)', // gestion de projet : ambre
  BC03: 'var(--bc03)', // CI/CD : vert
  BC04: 'var(--bc04)', // cloud : bleu ciel
  BC05: 'var(--bc05)', // données et IA : violet
};

export const BLOCK_NAME: Record<string, string> = {
  BC01: 'Architecture',
  BC02: 'Gestion de projet',
  BC03: 'CI/CD',
  BC04: 'Cloud',
  BC05: 'Données et IA',
};