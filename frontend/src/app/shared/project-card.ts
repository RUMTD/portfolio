import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOCK_COLOR, CONTEXT_LABEL, coverGradient, formatPeriod } from '../core/labels';
import { ProjectSummary } from '../core/models';

/**
 * Carte d'un projet : une couverture colorée (couleurs de ses blocs RNCP) avec son chiffre clé,
 * puis le titre, l'accroche et les technologies. Toute la carte est un lien.
 */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    <a class="card" [routerLink]="['/projets', p().slug]">
      <div class="cover" [style.background]="gradient()">
        <span class="context">{{ contextLabel() }}</span>
        @if (p().headline; as h) {
          <span class="metric"><strong>{{ h.value }}</strong> {{ h.label }}</span>
        } @else {
          <span class="metric"><strong>{{ p().technologies.length }}</strong> technologies</span>
        }
      </div>
      <div class="body">
        <h3>{{ p().title }}</h3>
        <p class="tagline">{{ p().tagline }}</p>
        <p class="tech">
          @for (t of topTech(); track t) { <span class="chip">{{ t }}</span> }
          @if (moreTech() > 0) { <span class="chip more">+{{ moreTech() }}</span> }
        </p>
        <p class="foot">
          <span class="blocks">
            @for (b of p().blocks; track b) {
              <span class="block" [style.--c]="color(b)">{{ b }}</span>
            }
          </span>
          <span class="period">{{ period() }}</span>
        </p>
      </div>
    </a>
  `,
  styles: `
    :host { display: block; }
    .card {
      display: flex; flex-direction: column; height: 100%;
      background: var(--card); border: 1px solid var(--rule); border-radius: var(--radius);
      overflow: hidden; color: inherit; text-decoration: none; box-shadow: var(--shadow);
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .card:hover, .card:focus-visible { transform: translateY(-4px); box-shadow: var(--shadow-hover); }
    .cover {
      position: relative; min-height: 8.5rem; padding: 1rem 1.2rem; color: #fff;
      display: flex; flex-direction: column; justify-content: space-between;
    }
    /* Motif de points discret par-dessus le dégradé */
    .cover::after {
      content: ''; position: absolute; inset: 0; pointer-events: none;
      background-image: radial-gradient(rgb(255 255 255 / .18) 1px, transparent 1px);
      background-size: 14px 14px;
      mask-image: linear-gradient(to left, #000, transparent 75%);
    }
    .context {
      align-self: flex-start; font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .06em;
      background: rgb(255 255 255 / .18); padding: .2rem .55rem; border-radius: 999px;
    }
    .metric { font-size: .95rem; font-weight: 550; position: relative; z-index: 1; }
    .metric strong { font-size: 2.2rem; font-weight: 800; letter-spacing: -.03em; margin-right: .25rem; line-height: 1; }
    .body { padding: 1.1rem 1.2rem 1.2rem; display: flex; flex-direction: column; gap: .55rem; flex: 1; }
    h3 { margin: 0; font-size: 1.2rem; font-weight: 700; letter-spacing: -.015em; line-height: 1.25; }
    .card:hover h3 { color: var(--cobalt); }
    .tagline { margin: 0; color: var(--ink-soft); font-size: .95rem; }
    .tech { margin: .2rem 0 0; display: flex; flex-wrap: wrap; gap: .35rem; }
    .more { background: transparent; border: 1px dashed var(--rule-strong); }
    .foot { margin: auto 0 0; padding-top: .7rem; display: flex; justify-content: space-between; align-items: center; gap: .5rem; font-size: .82rem; color: var(--slate); }
    .blocks { display: flex; gap: .3rem; flex-wrap: wrap; }
    .block {
      font-weight: 700; padding: .05rem .45rem; border-radius: 6px;
      color: var(--c); background: color-mix(in srgb, var(--c) 12%, white);
    }
  `,
})
export class ProjectCard {
  readonly project = input.required<ProjectSummary>();
  protected readonly p = this.project;

  protected readonly gradient = computed(() => coverGradient(this.p().blocks));
  protected readonly contextLabel = computed(() => CONTEXT_LABEL[this.p().context]);
  protected readonly period = computed(() => formatPeriod(this.p().startDate, this.p().endDate));
  protected readonly topTech = computed(() => this.p().technologies.slice(0, 5));
  protected readonly moreTech = computed(() => this.p().technologies.length - 5);

  protected color(block: string): string {
    return BLOCK_COLOR[block] ?? 'var(--slate)';
  }
}