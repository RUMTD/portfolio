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
/** Une couleur par bloc RNCP : on la retrouve sur les couvertures, les badges et les preuves. */
export const BLOCK_COLOR: Record<string, string> = {
  BC01: '#4f46e5', // architecture : indigo
  BC02: '#d97706', // gestion de projet : ambre
  BC03: '#059669', // CI/CD : vert
  BC04: '#0284c7', // cloud : bleu ciel
  BC05: '#9333ea', // données et IA : violet
};

export const BLOCK_NAME: Record<string, string> = {
  BC01: 'Architecture',
  BC02: 'Gestion de projet',
  BC03: 'CI/CD',
  BC04: 'Cloud',
  BC05: 'Données et IA',
};

/** Dégradé de couverture d'un projet, à partir des couleurs de ses blocs. */
export function coverGradient(blocks: string[]): string {
  const colors = blocks.map((b) => BLOCK_COLOR[b]).filter(Boolean);
  const [a, b] = [colors[0] ?? '#334155', colors[1] ?? colors[0] ?? '#0f172a'];
  return `linear-gradient(135deg, ${a} 0%, ${b} 100%)`;
}