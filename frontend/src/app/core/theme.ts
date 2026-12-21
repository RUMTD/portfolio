import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/**
 * Thème clair / sombre.
 * Le choix du visiteur est gardé dans le navigateur (localStorage). Sans choix, on suit le réglage du système.
 * Le script de index.html applique déjà le bon thème avant l'affichage, pour éviter un flash.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => {
      const t = this.theme();
      this.doc.documentElement.dataset['theme'] = t;
      this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f6f7f9' : '#0a0d14');
    });
  }

  toggle() {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    try { localStorage.setItem('theme', next); } catch { /* navigation privée : on ne garde pas le choix */ }
  }

  private initial(): Theme {
    const set = this.doc.documentElement.dataset['theme'];
    if (set === 'light' || set === 'dark') return set;
    return this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
}