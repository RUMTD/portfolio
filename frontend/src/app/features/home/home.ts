import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioApi } from '../../core/portfolio-api';
import { CoverageGrid } from '../../shared/coverage-grid';
import { LoadState } from '../../shared/load-state';
import { ProjectCard } from '../../shared/project-card';

@Component({
  selector: 'app-home',
  imports: [CoverageGrid, ProjectCard, LoadState, RouterLink],
  template: `
    <section class="hero rise">
      <div class="intro">
        <p class="eyebrow"><span class="live" aria-hidden="true"></span> Disponible pour un stage</p>
        <h1>Je conçois des logiciels <span class="grad">solides</span>, de l'architecture jusqu'à la production.</h1>
        <p class="lead">
          Ruben Magdiel DJAKOU TCHUETKA, étudiant en Expert en architecture et développement logiciel
          (RNCP 39765). Je cherche un stage pour progresser vers l'architecture logicielle, le développement
          full stack ou le DevOps. Chaque compétence affichée ici renvoie au projet qui la prouve.
        </p>
        <p class="actions">
          <a class="btn btn-primary" routerLink="/projets">Voir les projets</a>
          <a class="btn btn-ghost" href="https://github.com/RUMTD" rel="noopener">GitHub</a>
          <a class="btn btn-ghost" href="https://gitlab.com/djakoumagdiel" rel="noopener">GitLab</a>
        </p>

        @if (projects.hasValue() && matrix.hasValue()) {
          <dl class="stats">
            <div><dt>Projets</dt><dd>{{ projects.value().length }}</dd></div>
            <div><dt>Compétences prouvées</dt><dd>{{ proven() }}<small>/{{ total() }}</small></dd></div>
            <div><dt>Technologies</dt><dd>{{ techCount() }}</dd></div>
          </dl>
        }
      </div>

      <div class="coverage">
        <h2>Couverture du référentiel RNCP</h2>
        <p class="hint">Une case pleine = une compétence prouvée par au moins un projet.</p>
        <app-load-state [loading]="matrix.isLoading()" [error]="matrix.error()" />
        @if (matrix.hasValue()) {
          <app-coverage-grid [blocks]="matrix.value()" />
        }
      </div>
    </section>

    <section class="featured">
      <div class="head">
        <h2 class="section-title">Projets mis en avant</h2>
        <a routerLink="/projets">Tous les projets →</a>
      </div>
      <app-load-state [loading]="projects.isLoading()" [error]="projects.error()" [skeleton]="true" />
      <div class="card-grid">
        @for (p of featured(); track p.slug; let i = $index) {
          <app-project-card class="rise" [style.animation-delay.ms]="i * 70" [project]="p" />
        }
      </div>
    </section>
  `,
  styles: `
    .hero {
      display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 3.5rem; align-items: center;
      padding: 4.5rem 0 4rem;
    }
    .eyebrow {
      display: inline-flex; align-items: center; gap: .5rem; margin: 0 0 1.2rem;
      background: var(--card); border: 1px solid var(--rule); border-radius: 999px;
      padding: .3rem .8rem; font-size: .88rem; font-weight: 600; color: var(--ink-soft);
    }
    .live { width: .55rem; height: .55rem; border-radius: 50%; background: var(--pass); box-shadow: 0 0 0 4px var(--pass-soft); }
    h1 { font-size: clamp(2.3rem, 4.8vw, 3.6rem); line-height: 1.05; letter-spacing: -.035em; font-weight: 800; margin: 0 0 1.3rem; }
    .grad { background: var(--accent); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .lead { font-size: 1.12rem; color: var(--ink-soft); max-width: 56ch; margin: 0 0 1.8rem; }
    .actions { display: flex; flex-wrap: wrap; gap: .7rem; margin: 0; }
    .stats { display: flex; gap: 2.4rem; margin: 2.4rem 0 0; padding: 0; }
    .stats dt { font-size: .82rem; color: var(--slate); font-weight: 600; }
    .stats dd { margin: 0; font-size: 2rem; font-weight: 800; letter-spacing: -.03em; }
    .stats small { font-size: 1rem; color: var(--slate); font-weight: 600; }
    .coverage {
      background: var(--card); border: 1px solid var(--rule); border-radius: var(--radius);
      padding: 1.6rem 1.7rem; box-shadow: var(--shadow);
    }
    .coverage h2 { font-size: 1.05rem; font-weight: 700; margin: 0 0 .2rem; }
    .hint { margin: 0 0 1.1rem; font-size: .88rem; color: var(--slate); }
    .featured .head { display: flex; justify-content: space-between; align-items: baseline; }
    .featured .head a { font-weight: 600; text-decoration: none; }
    @media (max-width: 900px) {
      .hero { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; padding-top: 2.5rem; }
      .stats { gap: 1.6rem; }
    }
  `,
})
export default class Home {
  private readonly api = inject(PortfolioApi);
  protected readonly matrix = this.api.competenceMatrix();
  protected readonly projects = this.api.projects();
  protected readonly featured = computed(() => (this.projects.value() ?? []).filter((p) => p.featured));

  private readonly competences = computed(() => (this.matrix.value() ?? []).flatMap((b) => b.competences));
  protected readonly total = computed(() => this.competences().length);
  protected readonly proven = computed(() => this.competences().filter((c) => c.projects.length > 0).length);
  protected readonly techCount = computed(
    () => new Set((this.projects.value() ?? []).flatMap((p) => p.technologies)).size,
  );
}