import { Component, effect, input, signal } from '@angular/core';

/**
 * Affiché pendant le chargement ou en cas d'erreur d'un httpResource.
 * - Pendant le chargement : des cartes "squelettes" grises qui pulsent (la page n'est jamais vide).
 * - Si ça dure plus de 3 secondes : on explique que le serveur gratuit se réveille.
 */
@Component({
  selector: 'app-load-state',
  template: `
    @if (error()) {
      <p class="error" role="alert">
        Le serveur ne répond pas pour le moment. Recharge la page dans une minute.
      </p>
    } @else if (loading()) {
      @if (slow()) {
        <p class="slow" aria-live="polite">
          <span class="dot" aria-hidden="true"></span>
          Le serveur se réveille, cela peut prendre jusqu'à une minute. Merci de ta patience !
        </p>
      }
      @if (skeleton()) {
        <div class="card-grid" aria-hidden="true">
          @for (i of placeholders; track i) {
            <div class="sk-card"><div class="sk-cover"></div><div class="sk-line"></div><div class="sk-line short"></div></div>
          }
        </div>
      } @else {
        <p class="loading" aria-live="polite">Chargement…</p>
      }
    }
  `,
  styles: `
    p { margin: 1rem 0; color: var(--slate); }
    .error { color: var(--fail); }
    .slow {
      display: flex; align-items: center; gap: .6rem; background: var(--card); border: 1px solid var(--rule);
      border-radius: 10px; padding: .75rem 1rem; color: var(--ink-soft);
    }
    .dot { width: .6rem; height: .6rem; border-radius: 50%; background: var(--pass); animation: pulse 1.2s ease-in-out infinite; }
    .sk-card { background: var(--card); border: 1px solid var(--rule); border-radius: var(--radius); overflow: hidden; }
    .sk-cover, .sk-line { background: var(--paper-deep); animation: pulse 1.4s ease-in-out infinite; }
    .sk-cover { height: 8.5rem; }
    .sk-line { height: .9rem; margin: 1rem 1.2rem 0; border-radius: 6px; }
    .sk-line.short { width: 55%; margin-bottom: 1.4rem; }
    @keyframes pulse { 50% { opacity: .45; } }
  `,
})
export class LoadState {
  readonly loading = input(false);
  readonly error = input<unknown>(undefined);
  /** true : affiche des cartes squelettes (listes de projets) au lieu du simple "Chargement…". */
  readonly skeleton = input(false);

  protected readonly placeholders = [1, 2, 3];
  protected readonly slow = signal(false);

  constructor() {
    // Démarre un minuteur à chaque chargement ; l'annule quand le chargement se termine.
    effect((onCleanup) => {
      if (!this.loading()) {
        this.slow.set(false);
        return;
      }
      const timer = setTimeout(() => this.slow.set(true), 3000);
      onCleanup(() => clearTimeout(timer));
    });
  }
}