import { Component, input } from '@angular/core';

/** Message affiché pendant le chargement ou en cas d'erreur d'un httpResource. */
@Component({
  selector: 'app-load-state',
  template: `
    @if (error()) {
      <p class="error" role="alert">
        L'API ne répond pas. Le contenu n'a pas pu être chargé. Réessaie dans une minute.
      </p>
    } @else if (loading()) {
      <p class="loading" aria-live="polite">Chargement…</p>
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
