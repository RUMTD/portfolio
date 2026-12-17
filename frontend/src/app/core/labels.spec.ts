import { formatPeriod } from './labels';

describe('formatPeriod', () => {
  it('affiche "en cours" sans date de fin', () => {
    expect(formatPeriod('2026-12-14', null)).toBe('décembre 2026 – en cours');
  });

  it('affiche seulement la fin si le début est inconnu', () => {
    expect(formatPeriod(null, '2026-03-08')).toBe('mars 2026');
  });

  it('renvoie une chaîne vide sans aucune date', () => {
    expect(formatPeriod(null, null)).toBe('');
  });
});
