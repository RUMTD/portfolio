import { Component, input } from '@angular/core';

/** Message affiché pendant le chargement ou en cas d'erreur d'un httpResource. */
@Component({
  selector: 'app-load-state',
  template: `
    @if (error()) {
      <p class="error" role="alert">
        Le serveur ne répond pas pour le moment. Recharge la page dans une minute.
      </p>
    } @else if (loading()) {
      <p class="loading" aria-live="polite">Chargement… Si c'est la première visite depuis un moment, le serveur se réveille (jusqu'à une minute).</p>
    }
  `,
  styles: `
    p { margin: 1rem 0; color: var(--slate); }
    .error { color: var(--fail); }
  `,
})
export class LoadState {
  readonly loading = input(false);
  readonly error = input<unknown>(undefined);
}
