import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOCK_COLOR, BLOCK_NAME, CONTEXT_LABEL, formatPeriod } from '../../core/labels';
import { Technology, TechnologyCategory } from '../../core/models';
import { PortfolioApi } from '../../core/portfolio-api';
import { LoadState } from '../../shared/load-state';

const CATEGORY_LABEL: Record<TechnologyCategory, string> = {
  LANGAGE: 'Langages',
  BACKEND: 'Backend',
  FRONTEND: 'Frontend',
  DATA: 'Données',
  DEVOPS: 'DevOps et cloud',
  QUALITE: 'Qualité',
  SECURITE: 'Sécurité',
};

/** Page d'un projet, présentée comme une étude de cas. */
@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, LoadState],
  template: `
    <nav class="crumbs" aria-label="Fil d'Ariane">
      <a routerLink="/projets">Projets</a><span aria-hidden="true">/</span><span>{{ slug() }}</span>
    </nav>

    @if (project.error()) {
      <p class="missing">Ce projet n'existe pas ou plus. <a routerLink="/projets">Retour à la liste</a></p>
    }
    <app-load-state [loading]="project.isLoading()" />

    @if (project.hasValue()) {
      @let p = project.value();

      <!-- En-tête -->
      <header class="head rise">
        <p class="eyebrow">Étude de cas · {{ contextLabel() }}</p>
        <h1>{{ p.title }}</h1>
        <p class="tagline">{{ p.tagline }}</p>
        <dl class="facts">
          <div><dt>Période</dt><dd>{{ period() || '—' }}</dd></div>
          <div><dt>Contexte</dt><dd>{{ contextLabel() }}</dd></div>
          <div><dt>Blocs RNCP</dt><dd class="blocks">
            @for (b of blocks(); track b) {
              <span><i [style.background]="color(b)"></i>{{ b }}</span>
            }
          </dd></div>
          <div><dt>Technologies</dt><dd>{{ p.technologies.length }}</dd></div>
        </dl>
        <p class="links">
          @if (p.repositoryUrl) { <a class="btn btn-primary" [href]="p.repositoryUrl" rel="noopener">Voir le code source ↗</a> }
          @if (p.demoUrl) { <a class="btn btn-ghost" [href]="p.demoUrl" rel="noopener">Démo en ligne ↗</a> }
        </p>
      </header>

      <!-- Chiffres clés -->
      @if (p.metrics.length) {
        <dl class="metrics panel rise" style="animation-delay: 80ms">
          @for (m of p.metrics; track $index) {
            <div><dd>{{ m.value }}</dd><dt>{{ m.label }}</dt></div>
          }
        </dl>
      }

      <div class="layout">
        <div class="main">
          @if (p.challenge || p.role) {
            <section class="story">
              @if (p.challenge) {
                <div>
                  <p class="eyebrow">01 / Le défi</p>
                  <p class="big">{{ p.challenge }}</p>
                </div>
              }
              @if (p.role) {
                <div>
                  <p class="eyebrow">02 / Mon rôle</p>
                  <p class="big">{{ p.role }}</p>
                </div>
              }
            </section>
          }

          @if (p.steps.length) {
            <section>
              <p class="eyebrow">03 / Architecture</p>
              <h2>Comment ça marche</h2>
              <ol class="flow">
                @for (s of p.steps; track $index; let i = $index) {
                  <li class="panel">
                    <span class="n">{{ i + 1 < 10 ? '0' + (i + 1) : i + 1 }}</span>
                    <strong>{{ s.title }}</strong>
                    @if (s.detail) { <span class="d">{{ s.detail }}</span> }
                  </li>
                }
              </ol>
            </section>
          }

          <section>
            <p class="eyebrow">04 / Réalisation</p>
            <h2>Ce que j'ai construit</h2>
            @if (p.highlights.length) {
              <ul class="highlights">
                @for (h of p.highlights; track $index) { <li>{{ h }}</li> }
              </ul>
            }
            <p class="description">{{ p.description }}</p>
          </section>

          <section>
            <p class="eyebrow">05 / Compétences</p>
            <h2>Ce que ce projet prouve</h2>
            <div class="evidence">
              @for (c of p.competences; track c.code) {
                <article class="panel">
                  <p class="code">
                    <i [style.background]="color(c.blockCode)"></i>
                    <a routerLink="/competences" [fragment]="c.blockCode">{{ c.code }}</a>
                    <span>{{ blockName(c.blockCode) }}</span>
                  </p>
                  <h3>{{ c.label }}</h3>
                  <p>{{ c.evidence }}</p>
                </article>
              }
            </div>
          </section>
        </div>

        <aside class="stack panel">
          <h2>Stack technique</h2>
          @for (g of stack(); track g.label) {
            <h3>{{ g.label }}</h3>
            <p>@for (t of g.items; track t) { <span class="chip">{{ t }}</span> }</p>
          }
        </aside>
      </div>
    }
  `,
  styles: `
    .crumbs { display: flex; gap: .5rem; margin: 2.4rem 0 0; font-family: var(--mono); font-size: .78rem; color: var(--slate); }
    .crumbs a { color: var(--ink-soft); text-decoration: none; }
    .crumbs a:hover { color: var(--accent); }
    .missing { margin: 2rem 0; }

    .head { padding: 3rem 0 2.2rem; }
    h1 { font-size: clamp(2.2rem, 5vw, 3.6rem); letter-spacing: -.045em; line-height: 1.03; margin: 0 0 1rem; font-weight: 650; }
    .tagline { font-size: 1.2rem; max-width: 60ch; margin: 0 0 2rem; }
    .facts { display: grid; grid-template-columns: repeat(4, auto); justify-content: start; gap: 2.6rem; margin: 0 0 2rem; }
    .facts dt { font-family: var(--mono); font-size: .72rem; text-transform: uppercase; letter-spacing: .05em; color: var(--slate); }
    .facts dd { margin: .2rem 0 0; color: var(--ink); font-weight: 500; }
    .facts .blocks { display: flex; gap: .7rem; font-family: var(--mono); font-size: .9rem; }
    .facts .blocks span { display: inline-flex; align-items: center; gap: .3rem; }
    i { display: inline-block; width: .5rem; height: .5rem; border-radius: 50%; }
    .links { display: flex; gap: .7rem; flex-wrap: wrap; margin: 0; }

    .metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr)); margin: 0; padding: 0; overflow: hidden; }
    .metrics div { padding: 1.4rem 1.5rem; border-left: 1px solid var(--rule); display: flex; flex-direction: column; }
    .metrics div:first-child { border-left: 0; }
    .metrics dd { margin: 0; color: var(--accent); font-family: var(--mono); font-size: 2rem; font-weight: 600; letter-spacing: -.04em; line-height: 1.15; }
    .metrics dt { font-size: .88rem; color: var(--slate); }

    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 17rem; gap: 3.5rem; padding-top: 4rem; }
    .main { display: grid; gap: 4.5rem; align-content: start; }
    h2 { font-size: 1.6rem; font-weight: 650; letter-spacing: -.03em; margin: 0 0 1.4rem; }

    .story { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 2.5rem; }
    .big { margin: 0; font-size: 1.12rem; line-height: 1.6; color: var(--ink); }

    /* Le schéma : des blocs reliés par une ligne */
    .flow { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1.2rem; }
    .flow li { position: relative; padding: 1.1rem 1.1rem 1.2rem; display: flex; flex-direction: column; gap: .35rem; }
    .flow li:not(:last-child)::after {
      content: ''; position: absolute; top: 1.85rem; right: -1.2rem; width: 1.2rem; height: 1px; background: var(--accent);
      opacity: .6;
    }
    .n { font-family: var(--mono); font-size: .74rem; color: var(--accent); }
    .flow strong { font-size: 1rem; font-weight: 600; }
    .d { font-size: .86rem; color: var(--slate); line-height: 1.5; }

    .highlights { margin: 0 0 1.6rem; padding: 0; list-style: none; display: grid; gap: .7rem; }
    .highlights li { padding-left: 1.7rem; position: relative; color: var(--ink); font-weight: 500; }
    .highlights li::before { content: '→'; position: absolute; left: 0; color: var(--accent); font-family: var(--mono); }
    .description { max-width: 68ch; margin: 0; }

    .evidence { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 1rem; }
    .evidence article { padding: 1.2rem 1.3rem; }
    .code { margin: 0 0 .5rem; display: flex; gap: .5rem; align-items: center; font-family: var(--mono); font-size: .76rem; }
    .code a { color: var(--ink); text-decoration: none; font-weight: 600; }
    .code a:hover { color: var(--accent); }
    .code span { color: var(--slate); }
    .evidence h3 { font-size: .98rem; font-weight: 600; margin: 0 0 .5rem; line-height: 1.4; }
    .evidence p:last-child { margin: 0; font-size: .9rem; }

    .stack { position: sticky; top: 5.5rem; align-self: start; padding: 1.4rem 1.4rem 1.5rem; }
    .stack h2 { font-size: 1rem; margin: 0 0 .4rem; letter-spacing: -.01em; }
    .stack h3 { font-family: var(--mono); font-size: .7rem; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: var(--slate); margin: 1.1rem 0 .5rem; }
    .stack p { display: flex; flex-wrap: wrap; gap: .35rem; margin: 0; }

    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; gap: 3rem; padding-top: 3rem; }
      .stack { position: static; }
      .facts { grid-template-columns: repeat(2, auto); gap: 1.2rem 2.4rem; }
      .metrics div { border-left: 0; border-top: 1px solid var(--rule); }
      .flow li:not(:last-child)::after { display: none; }
    }
  `,
})
export default class ProjectDetail {
  /** Rempli automatiquement depuis l'URL /projets/:slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly project = inject(PortfolioApi).project(this.slug);

  protected readonly blocks = computed(() =>
    [...new Set((this.project.value()?.competences ?? []).map((c) => c.blockCode))].sort(),
  );
  protected readonly contextLabel = computed(() => {
    const p = this.project.value();
    return p ? CONTEXT_LABEL[p.context] : '';
  });
  protected readonly period = computed(() => {
    const p = this.project.value();
    return p ? formatPeriod(p.startDate, p.endDate) : '';
  });
  /** Technologies regroupées par catégorie, dans l'ordre renvoyé par l'API. */
  protected readonly stack = computed(() => {
    const groups = new Map<string, string[]>();
    for (const t of this.project.value()?.technologies ?? ([] as Technology[])) {
      const label = CATEGORY_LABEL[t.category];
      groups.set(label, [...(groups.get(label) ?? []), t.name]);
    }
    return [...groups].map(([label, items]) => ({ label, items }));
  });

  protected color(block: string) { return BLOCK_COLOR[block] ?? 'var(--slate)'; }
  protected blockName(block: string) { return BLOCK_NAME[block] ?? block; }
}