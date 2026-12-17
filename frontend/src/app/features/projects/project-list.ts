import { Component, inject, signal } from '@angular/core';
import { PortfolioApi } from '../../core/portfolio-api';
import { LoadState } from '../../shared/load-state';
import { ProjectRow } from '../../shared/project-row';

@Component({
  selector: 'app-project-list',
  imports: [ProjectRow, LoadState],
  template: `
    <header class="page-head">
      <h1>Projets</h1>
      <p>Filtre par bloc de compétences pour voir quels projets le démontrent.</p>
    </header>

    <div class="filters" role="group" aria-label="Filtrer par bloc">
      @for (b of blocks; track b.code) {
        <button type="button" [attr.aria-pressed]="block() === b.code" (click)="toggle(b.code)" [title]="b.title">
          {{ b.code }}
        </button>
      }
    </div>

    <app-load-state [loading]="projects.isLoading()" [error]="projects.error()" />
    @if (projects.hasValue()) {
      @for (p of projects.value(); track p.slug) {
        <app-project-row [project]="p" />
      } @empty {
        <p class="empty">Aucun projet ne couvre encore ce bloc. C'est le prochain à construire.</p>
      }
    }
  `,
  styles: `
    .filters { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0 0 1.5rem; }
    button {
      font: inherit; font-weight: 600; font-size: .9rem; cursor: pointer;
      background: transparent; color: var(--ink); border: 1px solid var(--rule-strong);
      padding: .35rem .75rem; border-radius: 4px;
    }
    button[aria-pressed='true'] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
    .empty { color: var(--slate); padding: 1.4rem 0; border-top: 1px solid var(--rule); }
  `,
})
export default class ProjectList {
  protected readonly blocks = [
    { code: 'BC01', title: 'Concevoir et modéliser l’architecture logicielle' },
    { code: 'BC02', title: 'Manager les projets numériques' },
    { code: 'BC03', title: 'Intégration et déploiement continu' },
    { code: 'BC04', title: 'Cloud computing' },
    { code: 'BC05', title: 'Données décisionnelles et IA' },
  ];

  // Quand ce signal change, httpResource relance la requête avec ?block=...
  protected readonly block = signal<string | null>(null);
  protected readonly projects = inject(PortfolioApi).projects(this.block);

  protected toggle(code: string) {
    this.block.update((current) => (current === code ? null : code));
  }
}
