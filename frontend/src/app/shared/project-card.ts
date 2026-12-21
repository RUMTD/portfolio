import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOCK_COLOR, BLOCK_NAME, CONTEXT_LABEL, formatPeriod } from '../core/labels';
import { ProjectSummary } from '../core/models';

/** Carte d'un projet (accueil et page Projets). Toute la carte est un lien vers l'étude de cas. */
@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  template: `
    <a class="card panel" [routerLink]="['/projets', p().slug]">
      <p class="top">
        <span>@if (index()) { {{ number() }} · } {{ contextLabel() }}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </p>
      <h3>{{ p().title }}</h3>
      <p class="tagline">{{ p().tagline }}</p>
      @if (p().headline; as h) {
        <p class="metric"><strong>{{ h.value }}</strong> {{ h.label }}</p>
      }
      <p class="tech">
        @for (t of topTech(); track t) { <span class="chip">{{ t }}</span> }
        @if (moreTech() > 0) { <span class="chip">+{{ moreTech() }}</span> }
      </p>
      <p class="foot">
        <span class="blocks">
          @for (b of p().blocks; track b) {
            <span class="block" [title]="name(b)"><span class="dot" [style.background]="color(b)"></span>{{ b }}</span>
          }
        </span>
        <span>{{ period() }}</span>
      </p>
    </a>
  `,
  styles: `
    :host { display: block; }
    .card {
      display: flex; flex-direction: column; gap: .7rem; height: 100%; padding: 1.4rem 1.4rem 1.2rem;
      color: inherit; text-decoration: none; position: relative; overflow: hidden;
      transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
    }
    /* Liseré lumineux en haut de la carte au survol */
    .card::before {
      content: ''; position: absolute; inset: 0 0 auto; height: 1px; opacity: 0; transition: opacity .2s ease;
      background: linear-gradient(90deg, transparent, var(--accent), transparent);
    }
    .card:hover, .card:focus-visible { border-color: var(--rule-strong); transform: translateY(-3px); box-shadow: var(--shadow-hover); }
    .card:hover::before { opacity: 1; }
    .top { display: flex; justify-content: space-between; margin: 0; font-family: var(--mono); font-size: .74rem; color: var(--slate); text-transform: uppercase; letter-spacing: .04em; }
    .arrow { font-size: 1rem; transition: transform .2s ease, color .2s ease; }
    .card:hover .arrow { color: var(--accent); transform: translate(2px, -2px); }
    h3 { margin: .2rem 0 0; font-size: 1.2rem; font-weight: 600; letter-spacing: -.02em; line-height: 1.3; }
    .tagline { margin: 0; font-size: .95rem; }
    .metric { margin: .2rem 0 0; font-size: .9rem; color: var(--slate); }
    .metric strong { color: var(--accent); font-family: var(--mono); font-size: 1rem; margin-right: .3rem; }
    .tech { margin: .2rem 0 0; display: flex; flex-wrap: wrap; gap: .35rem; }
    .foot {
      margin: auto 0 0; padding-top: .9rem; border-top: 1px solid var(--rule);
      display: flex; justify-content: space-between; align-items: center; gap: .5rem;
      font-size: .8rem; color: var(--slate);
    }
    .blocks { display: flex; gap: .7rem; flex-wrap: wrap; font-family: var(--mono); }
    .block { display: inline-flex; align-items: center; gap: .3rem; }
    .dot { width: .45rem; height: .45rem; border-radius: 50%; }
  `,
})
export class ProjectCard {
  readonly project = input.required<ProjectSummary>();
  /** Numéro affiché en haut de la carte (01, 02...), facultatif. */
  readonly index = input<number>();
  protected readonly p = this.project;

  protected readonly number = computed(() => String(this.index() ?? 0).padStart(2, '0'));
  protected readonly contextLabel = computed(() => CONTEXT_LABEL[this.p().context]);
  protected readonly period = computed(() => formatPeriod(this.p().startDate, this.p().endDate));
  protected readonly topTech = computed(() => this.p().technologies.slice(0, 4));
  protected readonly moreTech = computed(() => this.p().technologies.length - 4);

  protected color(block: string) { return BLOCK_COLOR[block] ?? 'var(--slate)'; }
  protected name(block: string) { return BLOCK_NAME[block] ?? block; }
}