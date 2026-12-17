import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CompetenceBlock } from '../core/models';

/**
 * Carte de couverture du référentiel : une ligne par bloc, une case par compétence.
 * Case pleine = compétence prouvée par au moins un projet.
 * Inspirée d'un rapport de couverture de tests : c'est le langage d'un dev qui fait de la CI.
 */
@Component({
  selector: 'app-coverage-grid',
  imports: [RouterLink],
  template: `
    <figure class="grid" [attr.aria-label]="summary()">
      @for (block of blocks(); track block.code) {
        <a class="row" routerLink="/competences" [fragment]="block.code">
          <span class="code">{{ block.code }}</span>
          <span class="cells">
            @for (c of block.competences; track c.code) {
              <span class="cell" [class.on]="c.projects.length > 0" [title]="c.code + ' · ' + c.label"></span>
            }
          </span>
          <span class="count">{{ proven(block) }}/{{ block.competences.length }}</span>
        </a>
      }
      <figcaption>{{ summary() }}</figcaption>
    </figure>
  `,
  styles: `
    .grid { margin: 0; display: grid; gap: .55rem; }
    .row {
      display: grid; grid-template-columns: 3.2rem minmax(0, 1fr) 2.6rem; align-items: center; gap: .9rem;
      color: inherit; text-decoration: none; padding: .25rem .4rem; margin: 0 -.4rem; border-radius: 4px;
    }
    .row:hover, .row:focus-visible { background: var(--paper-deep); }
    .code { font-weight: 600; font-variant-numeric: tabular-nums; }
    .count { color: var(--slate); font-variant-numeric: tabular-nums; text-align: right; font-size: .9rem; }
    .cells { display: grid; grid-template-columns: repeat(7, minmax(0, 1.35rem)); gap: 4px; }
    .cell {
      aspect-ratio: 1; border-radius: 2px;
      background: var(--empty); box-shadow: inset 0 0 0 1px rgb(23 32 43 / .06);
    }
    .cell.on { background: var(--pass); }
    figcaption { margin-top: .6rem; color: var(--slate); font-size: .95rem; }
  `,
})
export class CoverageGrid {
  readonly blocks = input.required<CompetenceBlock[]>();

  protected readonly summary = computed(() => {
    const all = this.blocks().flatMap((b) => b.competences);
    const ok = all.filter((c) => c.projects.length > 0).length;
    return `${ok} compétences sur ${all.length} prouvées par au moins un projet.`;
  });

  protected proven(block: CompetenceBlock): number {
    return block.competences.filter((c) => c.projects.length > 0).length;
  }
}
