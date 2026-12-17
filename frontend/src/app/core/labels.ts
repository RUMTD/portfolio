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
