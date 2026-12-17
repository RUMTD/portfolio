import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioApi } from '../../core/portfolio-api';
import { LoadState } from '../../shared/load-state';

@Component({
  selector: 'app-competences',
  imports: [RouterLink, LoadState],
  template: `
    <header class="page-head">
      <h1>Compétences</h1>
      <p>
        Les cinq blocs du titre RNCP 39765, compétence par compétence.
        Une compétence sans projet est affichée comme telle : c'est la feuille de route des prochains projets.
      </p>
    </header>

    <app-load-state [loading]="matrix.isLoading()" [error]="matrix.error()" />

    @for (block of matrix.value() ?? []; track block.code) {
      <section class="block" [id]="block.code">
        <h2><span class="code">{{ block.code }}</span> {{ block.title }}</h2>
        <p class="desc">{{ block.description }}</p>
        <ul>
          @for (c of block.competences; track c.code) {
            <li [class.todo]="c.projects.length === 0">
              <span class="mark" aria-hidden="true"></span>
              <span class="label"><span class="ccode">{{ c.code }}</span> {{ c.label }}</span>
              <span class="proofs">
                @for (p of c.projects; track p.slug) {
                  <a [routerLink]="['/projets', p.slug]">{{ p.title }}</a>
                } @empty {
                  <span class="none">À prouver</span>
                }
              </span>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styles: `
    .block { padding: 2rem 0; border-top: 1px solid var(--rule); scroll-margin-top: 5rem; }
    h2 { font-size: 1.4rem; letter-spacing: -.01em; margin: 0 0 .4rem; }
    .code { color: var(--cobalt); margin-right: .3rem; }
    .desc { color: var(--slate); margin: 0 0 1.2rem; max-width: 70ch; }
    ul { list-style: none; margin: 0; padding: 0; }
    li {
      display: grid; grid-template-columns: .9rem 1fr 16rem; gap: 1rem; align-items: baseline;
      padding: .6rem 0; border-bottom: 1px dashed var(--rule);
    }
    .mark { width: .8rem; height: .8rem; border-radius: 2px; background: var(--pass); align-self: start; margin-top: .4em; }
    li.todo .mark { background: var(--empty); }
    li.todo .label { color: var(--slate); }
    .ccode { font-weight: 600; font-variant-numeric: tabular-nums; margin-right: .3rem; }
    .proofs { display: flex; flex-wrap: wrap; gap: .2rem .8rem; font-size: .95rem; }
    .none { color: var(--slate); font-style: italic; }
    @media (max-width: 700px) { li { grid-template-columns: .9rem 1fr; } .proofs { grid-column: 2; } }
  `,
})
export default class Competences {
  protected readonly matrix = inject(PortfolioApi).competenceMatrix();
}
