import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioApi } from '../../core/portfolio-api';
import { CoverageGrid } from '../../shared/coverage-grid';
import { LoadState } from '../../shared/load-state';
import { ProjectRow } from '../../shared/project-row';

@Component({
  selector: 'app-home',
  imports: [CoverageGrid, ProjectRow, LoadState, RouterLink],
  template: `
    <section class="hero">
      <div class="intro">
        <h1>Je conçois des logiciels solides, de l'architecture jusqu'à la production.</h1>
        <p class="lead">
          Étudiant en Expert en architecture et développement logiciel (RNCP 39765, niveau 7),
          je travaille sur toute la chaîne : API Java et Spring Boot, front Angular, CI/CD, cloud et données.
          Je cherche un stage pour progresser vers l'architecture logicielle, le rôle de tech lead,
          le développement full stack ou le DevOps.
          Chaque compétence affichée ici renvoie au projet qui la prouve.
        </p>
        <p class="actions">
          <a class="primary" routerLink="/projets">Voir les projets</a>
          <a href="https://github.com/RUMTD" rel="noopener">GitHub</a>
          <a href="https://gitlab.com/djakoumagdiel" rel="noopener">GitLab</a>
        </p>
      </div>
      <div class="coverage">
        <h2>Couverture du référentiel</h2>
        <app-load-state [loading]="matrix.isLoading()" [error]="matrix.error()" />
        @if (matrix.hasValue()) {
          <app-coverage-grid [blocks]="matrix.value()" />
        }
      </div>
    </section>

    <section>
      <h2 class="section-title">Projets mis en avant</h2>
      <app-load-state [loading]="projects.isLoading()" [error]="projects.error()" />
      @for (p of featured(); track p.slug) {
        <app-project-row [project]="p" />
      }
    </section>
  `,
  styles: `
    .hero {
      display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 4rem; align-items: start;
      padding: 4rem 0 4.5rem;
    }
    h1 { font-size: clamp(2rem, 4.2vw, 3.1rem); line-height: 1.08; letter-spacing: -.025em; font-weight: 700; margin: 0 0 1.4rem; max-width: 18ch; }
    .lead { font-size: 1.15rem; max-width: 52ch; margin: 0 0 1.8rem; }
    .actions { display: flex; gap: 1.4rem; align-items: center; margin: 0; }
    .primary { background: var(--ink); color: var(--paper); padding: .7rem 1.1rem; border-radius: 4px; text-decoration: none; font-weight: 600; }
    .primary:hover { background: var(--cobalt); }
    .coverage { background: var(--card); border: 1px solid var(--rule); border-radius: 6px; padding: 1.5rem 1.6rem; }
    .coverage h2 { font-size: 1rem; font-weight: 650; margin: 0 0 1rem; }
    @media (max-width: 860px) { .hero { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; padding-top: 2.5rem; } }
  `,
})
export default class Home {
  private readonly api = inject(PortfolioApi);
  protected readonly matrix = this.api.competenceMatrix();
  protected readonly projects = this.api.projects();
  protected readonly featured = computed(() => (this.projects.value() ?? []).filter((p) => p.featured));
}
