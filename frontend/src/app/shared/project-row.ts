import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTEXT_LABEL, formatPeriod } from '../core/labels';
import { ProjectSummary } from '../core/models';

/** Une ligne de projet dans une liste (accueil et page Projets). */
@Component({
  selector: 'app-project-row',
  imports: [RouterLink],
  template: `
    <a class="row" [routerLink]="['/projets', project().slug]">
      <div class="main">
        <h3>{{ project().title }}</h3>
        <p class="tagline">{{ project().tagline }}</p>
        <p class="tech">{{ project().technologies.join(', ') }}</p>
      </div>
      <div class="meta">
        <span>{{ contextLabel() }}</span>
        <span>{{ period() }}</span>
        <span class="blocks">
          @for (b of project().blocks; track b) { <span class="block">{{ b }}</span> }
        </span>
      </div>
    </a>
  `,
  styles: `
    .row {
      display: grid; grid-template-columns: 1fr 12rem; gap: 2rem;
      padding: 1.4rem 0; border-top: 1px solid var(--rule);
      color: inherit; text-decoration: none;
    }
    .row:hover h3, .row:focus-visible h3 { color: var(--cobalt); }
    h3 { margin: 0 0 .3rem; font-size: 1.35rem; font-weight: 650; letter-spacing: -.01em; }
    .tagline { margin: 0 0 .5rem; max-width: 60ch; }
    .tech { margin: 0; color: var(--slate); font-size: .92rem; }
    .meta { display: flex; flex-direction: column; gap: .25rem; color: var(--slate); font-size: .92rem; text-align: right; }
    .blocks { display: flex; gap: .3rem; justify-content: flex-end; margin-top: .3rem; }
    .block { background: var(--pass-soft); color: var(--pass-ink); padding: .05rem .4rem; border-radius: 3px; font-weight: 600; font-size: .8rem; }
    @media (max-width: 640px) {
      .row { grid-template-columns: 1fr; gap: .6rem; }
      .meta { text-align: left; }
      .blocks { justify-content: flex-start; }
    }
  `,
})
export class ProjectRow {
  readonly project = input.required<ProjectSummary>();
  protected readonly contextLabel = computed(() => CONTEXT_LABEL[this.project().context]);
  protected readonly period = computed(() => formatPeriod(this.project().startDate, this.project().endDate));
}
