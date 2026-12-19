import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOCK_COLOR, BLOCK_NAME, CONTEXT_LABEL, coverGradient, formatPeriod } from '../../core/labels';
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
    <p class="back"><a routerLink="/projets">← Tous les projets</a></p>

    @if (project.error()) {
      <p class="missing">Ce projet n'existe pas ou plus. <a routerLink="/projets">Retour à la liste</a></p>
    }
    <app-load-state [loading]="project.isLoading()" />

    @if (project.hasValue()) {
      @let p = project.value();

      <!-- 1. Bandeau d'en-tête aux couleurs des blocs du projet -->
      <header class="hero rise" [style.background]="gradient()">
        <p class="context">{{ contextLabel() }} · {{ period() }}</p>
        <h1>{{ p.title }}</h1>
        <p class="tagline">{{ p.tagline }}</p>
        <p class="links">
          @if (p.repositoryUrl) { <a class="btn light" [href]="p.repositoryUrl" rel="noopener">Voir le code</a> }
          @if (p.demoUrl) { <a class="btn outline" [href]="p.demoUrl" rel="noopener">Démo en ligne</a> }
        </p>
      </header>

      <!-- 2. Chiffres clés -->
      @if (p.metrics.length) {
        <dl class="metrics rise">
          @for (m of p.metrics; track $index) {
            <div><dd>{{ m.value }}</dd><dt>{{ m.label }}</dt></div>
          }
        </dl>
      }

      <div class="layout">
        <div class="main">
          <!-- 3. Le défi et mon rôle -->
          @if (p.challenge || p.role) {
            <section class="story">
              @if (p.challenge) {
                <article class="panel">
                  <h2><span class="num">01</span> Le défi</h2>
                  <p>{{ p.challenge }}</p>
                </article>
              }
              @if (p.role) {
                <article class="panel">
                  <h2><span class="num">02</span> Mon rôle</h2>
                  <p>{{ p.role }}</p>
                </article>
              }
            </section>
          }

          <!-- 4. Schéma "Comment ça marche" -->
          @if (p.steps.length) {
            <section>
              <h2 class="title">Comment ça marche</h2>
              <ol class="flow">
                @for (s of p.steps; track $index; let i = $index) {
                  <li>
                    <span class="step-num">{{ i + 1 }}</span>
                    <strong>{{ s.title }}</strong>
                    @if (s.detail) { <span>{{ s.detail }}</span> }
                  </li>
                }
              </ol>
            </section>
          }

          <!-- 5. Points forts et détail -->
          <section>
            <h2 class="title">Ce que j'ai réalisé</h2>
            @if (p.highlights.length) {
              <ul class="highlights">
                @for (h of p.highlights; track $index) { <li>{{ h }}</li> }
              </ul>
            }
            <p class="description">{{ p.description }}</p>
          </section>

          <!-- 6. Les preuves de compétences -->
          <section>
            <h2 class="title">Compétences démontrées</h2>
            <div class="evidence">
              @for (c of p.competences; track c.code) {
                <article [style.--c]="color(c.blockCode)">
                  <p class="code">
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

        <!-- 7. La stack, groupée par catégorie -->
        <aside class="stack">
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
    .back { margin: 2rem 0 1rem; font-size: .95rem; }
    .back a { text-decoration: none; font-weight: 600; }
    .missing { margin: 2rem 0; }

    .hero {
      position: relative; overflow: hidden; color: #fff; border-radius: calc(var(--radius) + 6px);
      padding: 2.6rem 2.4rem 3.2rem; box-shadow: var(--shadow-hover);
    }
    .hero::after {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(rgb(255 255 255 / .16) 1px, transparent 1px); background-size: 16px 16px;
      mask-image: linear-gradient(to left, #000, transparent 70%);
    }
    .hero > * { position: relative; z-index: 1; }
    .context { margin: 0 0 .8rem; font-size: .85rem; font-weight: 700; text-transform: uppercase; letter-spacing: .07em; opacity: .9; }
    h1 { font-size: clamp(2rem, 4.5vw, 3.2rem); letter-spacing: -.03em; line-height: 1.05; margin: 0 0 .8rem; font-weight: 800; }
    .tagline { font-size: 1.15rem; max-width: 58ch; margin: 0 0 1.5rem; opacity: .95; }
    .links { display: flex; gap: .7rem; flex-wrap: wrap; margin: 0; }
    .btn { padding: .6rem 1.1rem; border-radius: 10px; font-weight: 700; text-decoration: none; }
    .light { background: #fff; color: var(--ink); }
    .outline { color: #fff; border: 1px solid rgb(255 255 255 / .6); }

    .metrics {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(8.5rem, 1fr)); gap: 1px;
      margin: -1.4rem 1.4rem 0; position: relative; z-index: 2;
      background: var(--rule); border: 1px solid var(--rule); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow);
    }
    .metrics div { background: var(--card); padding: 1.1rem 1.3rem; }
    .metrics dd { margin: 0; font-size: 2.1rem; font-weight: 800; letter-spacing: -.03em; line-height: 1.1; }
    .metrics dt { color: var(--slate); font-size: .9rem; font-weight: 550; }

    .layout { display: grid; grid-template-columns: minmax(0, 1fr) 16rem; gap: 3rem; padding-top: 2.8rem; }
    .main { display: grid; gap: 2.8rem; align-content: start; }
    .title { font-size: 1.35rem; font-weight: 750; letter-spacing: -.015em; margin: 0 0 1.1rem; }

    .story { display: grid; grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); gap: 1.2rem; }
    .panel { background: var(--card); border: 1px solid var(--rule); border-radius: var(--radius); padding: 1.3rem 1.4rem; }
    .panel h2 { font-size: 1.05rem; margin: 0 0 .5rem; display: flex; align-items: center; gap: .6rem; }
    .panel p { margin: 0; color: var(--ink-soft); }
    .num { font-size: .78rem; font-weight: 800; color: var(--cobalt); background: color-mix(in srgb, var(--cobalt) 12%, white); padding: .1rem .45rem; border-radius: 6px; }

    /* Le schéma : des étapes reliées par des flèches, qui passent à la ligne sur mobile */
    .flow { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 1.6rem; counter-reset: step; }
    .flow li {
      position: relative; flex: 1 1 9.5rem; min-width: 9.5rem;
      background: var(--card); border: 1px solid var(--rule); border-radius: 12px; padding: 1rem 1rem 1.05rem;
      display: flex; flex-direction: column; gap: .3rem; box-shadow: var(--shadow);
    }
    .flow li:not(:last-child)::after {
      content: '→'; position: absolute; right: -1.32rem; top: 50%; transform: translateY(-50%);
      color: var(--slate); font-weight: 700; font-size: 1.1rem;
    }
    .step-num {
      width: 1.7rem; height: 1.7rem; border-radius: 50%; display: grid; place-items: center;
      background: var(--accent); color: #fff; font-size: .8rem; font-weight: 800;
    }
    .flow strong { font-size: 1rem; }
    .flow span:not(.step-num) { font-size: .86rem; color: var(--slate); line-height: 1.45; }

    .highlights { margin: 0 0 1.4rem; padding: 0; list-style: none; display: grid; gap: .6rem; }
    .highlights li { padding-left: 2rem; position: relative; font-weight: 600; }
    .highlights li::before {
      content: '✓'; position: absolute; left: 0; top: .05rem; width: 1.3rem; height: 1.3rem; border-radius: 50%;
      display: grid; place-items: center; font-size: .75rem; background: var(--pass-soft); color: var(--pass-ink);
    }
    .description { max-width: 68ch; margin: 0; color: var(--ink-soft); }

    .evidence { display: grid; grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr)); gap: 1rem; }
    .evidence article {
      background: var(--card); border: 1px solid var(--rule); border-top: 4px solid var(--c);
      border-radius: 12px; padding: 1rem 1.1rem;
    }
    .code { margin: 0 0 .3rem; display: flex; gap: .5rem; align-items: center; font-size: .82rem; }
    .code a { font-weight: 800; color: var(--c); text-decoration: none; }
    .code span { color: var(--slate); }
    .evidence h3 { font-size: .98rem; margin: 0 0 .4rem; line-height: 1.35; }
    .evidence p:last-child { margin: 0; font-size: .92rem; color: var(--ink-soft); }

    .stack { position: sticky; top: 5.5rem; align-self: start; background: var(--card); border: 1px solid var(--rule); border-radius: var(--radius); padding: 1.2rem 1.3rem; }
    .stack h2 { font-size: 1.05rem; margin: 0 0 .6rem; }
    .stack h3 { font-size: .78rem; text-transform: uppercase; letter-spacing: .06em; color: var(--slate); margin: 1rem 0 .4rem; }
    .stack p { display: flex; flex-wrap: wrap; gap: .35rem; margin: 0; }

    @media (max-width: 860px) {
      .layout { grid-template-columns: 1fr; gap: 2rem; }
      .stack { position: static; }
      .hero { padding: 2rem 1.4rem 2.6rem; }
      .flow { gap: .8rem; }
      .metrics dd { font-size: 1.7rem; }
      .metrics { margin: -1rem .6rem 0; }
      .flow li:not(:last-child)::after { display: none; }
    }
  `,
})
export default class ProjectDetail {
  /** Rempli automatiquement depuis l'URL /projets/:slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly project = inject(PortfolioApi).project(this.slug);

  private readonly blocks = computed(() => [
    ...new Set((this.project.value()?.competences ?? []).map((c) => c.blockCode)),
  ].sort());
  protected readonly gradient = computed(() => coverGradient(this.blocks()));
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