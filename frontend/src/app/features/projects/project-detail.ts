import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTEXT_LABEL, formatPeriod } from '../../core/labels';
import { PortfolioApi } from '../../core/portfolio-api';
import { LoadState } from '../../shared/load-state';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, LoadState],
  template: `
    <p class="back"><a routerLink="/projets">Tous les projets</a></p>

    @if (project.error()) {
      <p class="missing">Ce projet n'existe pas ou plus. <a routerLink="/projets">Retour à la liste</a></p>
    }
    <app-load-state [loading]="project.isLoading()" />

    @if (project.hasValue()) {
      @let p = project.value();
      <header class="head">
        <p class="context">{{ contextLabel() }}<span class="sep">,</span> {{ period() }}</p>
        <h1>{{ p.title }}</h1>
        <p class="tagline">{{ p.tagline }}</p>
        <p class="links">
          @if (p.repositoryUrl) { <a [href]="p.repositoryUrl" rel="noopener">Code source</a> }
          @if (p.demoUrl) { <a [href]="p.demoUrl" rel="noopener">Démo en ligne</a> }
        </p>
      </header>

      <div class="body">
        <div>
          @if (p.highlights.length) {
            <ul class="highlights">
              @for (h of p.highlights; track $index) { <li>{{ h }}</li> }
            </ul>
          }
          <p class="description">{{ p.description }}</p>

          <h2>Compétences démontrées</h2>
          <dl class="evidence">
            @for (c of p.competences; track c.code) {
              <div>
                <dt><a routerLink="/competences" [fragment]="c.blockCode">{{ c.code }}</a> {{ c.label }}</dt>
                <dd>{{ c.evidence }}</dd>
              </div>
            }
          </dl>
        </div>

        <aside>
          <h2>Stack</h2>
          <ul class="stack">
            @for (t of p.technologies; track t.name) { <li>{{ t.name }}</li> }
          </ul>
        </aside>
      </div>
    }
  `,
  styles: `
    .back { margin: 2rem 0 0; font-size: .95rem; }
    .missing { margin: 2rem 0; }
    .head { padding: 1.5rem 0 2rem; border-bottom: 1px solid var(--rule); }
    .context { color: var(--slate); margin: 0 0 .6rem; }
    .sep { margin-right: .15rem; }
    h1 { font-size: clamp(2rem, 4vw, 2.8rem); letter-spacing: -.02em; line-height: 1.1; margin: 0 0 .6rem; }
    .tagline { font-size: 1.15rem; max-width: 55ch; margin: 0 0 1.2rem; }
    .links { display: flex; gap: 1.4rem; margin: 0; font-weight: 600; }
    .body { display: grid; grid-template-columns: 1fr 14rem; gap: 4rem; padding: 2rem 0; }
    .highlights { margin: 0 0 1.6rem; padding: 0; list-style: none; display: grid; gap: .45rem; }
    .highlights li { padding-left: 1.3rem; position: relative; font-weight: 550; }
    .highlights li::before { content: ''; position: absolute; left: 0; top: .5em; width: .6rem; height: .6rem; background: var(--pass); border-radius: 1px; }
    .description { max-width: 65ch; margin: 0 0 2.5rem; }
    h2 { font-size: 1.1rem; font-weight: 650; margin: 0 0 1rem; }
    .evidence { margin: 0; display: grid; gap: 1.2rem; }
    .evidence div { border-left: 3px solid var(--pass); padding-left: 1rem; }
    dt { font-weight: 600; margin-bottom: .25rem; }
    dt a { font-variant-numeric: tabular-nums; margin-right: .35rem; }
    dd { margin: 0; color: var(--ink-soft); max-width: 62ch; }
    .stack { list-style: none; margin: 0; padding: 0; display: grid; gap: .35rem; color: var(--ink-soft); }
    @media (max-width: 760px) { .body { grid-template-columns: 1fr; gap: 2rem; } }
  `,
})
export default class ProjectDetail {
  /** Rempli automatiquement depuis l'URL /projets/:slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly project = inject(PortfolioApi).project(this.slug);
  protected readonly contextLabel = computed(() => {
    const p = this.project.value();
    return p ? CONTEXT_LABEL[p.context] : '';
  });
  protected readonly period = computed(() => {
    const p = this.project.value();
    return p ? formatPeriod(p.startDate, p.endDate) : '';
  });
}
