import { Component, inject, signal } from '@angular/core';
import { BLOCK_COLOR, BLOCK_NAME } from '../../core/labels';
import { PortfolioApi } from '../../core/portfolio-api';
import { LoadState } from '../../shared/load-state';
import { ProjectCard } from '../../shared/project-card';

@Component({
  selector: 'app-project-list',
  imports: [ProjectCard, LoadState],
  template: `
    <header class="page-head rise">
      <h1>Projets</h1>
      <p>Chaque projet est raconté comme une étude de cas : le défi, mon rôle, comment ça marche et ce que ça prouve.
         Filtre par bloc de compétences pour voir quels projets le démontrent.</p>
    </header>

    <div class="filters" role="group" aria-label="Filtrer par bloc">
      <button type="button" [attr.aria-pressed]="block() === null" (click)="block.set(null)">Tous</button>
      @for (b of blocks; track b) {
        <button type="button" [attr.aria-pressed]="block() === b" (click)="toggle(b)" [style.--c]="color(b)">
          <span class="dot" aria-hidden="true"></span>{{ b }} · {{ name(b) }}
        </button>
      }
    </div>

    <app-load-state [loading]="projects.isLoading()" [error]="projects.error()" [skeleton]="true" />
    @if (projects.hasValue()) {
      <div class="card-grid">
        @for (p of projects.value(); track p.slug; let i = $index) {
          <app-project-card class="rise" [style.animation-delay.ms]="i * 60" [project]="p" />
        } @empty {
          <p class="empty">Aucun projet ne couvre encore ce bloc. C'est le prochain à construire.</p>
        }
      </div>
    }
  `,
  styles: `
    .filters { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0 0 1.8rem; }
    button {
      --c: var(--ink);
      display: inline-flex; align-items: center; gap: .45rem;
      font: inherit; font-weight: 600; font-size: .88rem; cursor: pointer;
      background: var(--card); color: var(--ink-soft); border: 1px solid var(--rule-strong);
      padding: .4rem .85rem; border-radius: 999px; transition: all .15s ease;
    }
    button:hover { border-color: var(--c); color: var(--ink); }
    button[aria-pressed='true'] { background: var(--c); border-color: var(--c); color: #fff; }
    .dot { width: .55rem; height: .55rem; border-radius: 50%; background: var(--c); }
    button[aria-pressed='true'] .dot { background: #fff; }
    .empty { grid-column: 1 / -1; color: var(--slate); padding: 1.4rem 0; }
  `,
})
export default class ProjectList {
  protected readonly blocks = ['BC01', 'BC02', 'BC03', 'BC04', 'BC05'];

  // Quand ce signal change, httpResource relance la requête avec ?block=...
  protected readonly block = signal<string | null>(null);
  protected readonly projects = inject(PortfolioApi).projects(this.block);

  protected toggle(code: string) {
    this.block.update((current) => (current === code ? null : code));
  }

  protected color(code: string) { return BLOCK_COLOR[code]; }
  protected name(code: string) { return BLOCK_NAME[code]; }
}