import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioApi } from '../../core/portfolio-api';
import { PROFILE } from '../../core/profile';
import { CoverageGrid } from '../../shared/coverage-grid';
import { LoadState } from '../../shared/load-state';
import { ProjectCard } from '../../shared/project-card';

/**
 * Accueil. Tout ce qui ne dépend pas de la base (présentation, domaines, contact) est écrit ici :
 * la page s'affiche instantanément, même pendant que le serveur gratuit se réveille.
 */
@Component({
  selector: 'app-home',
  imports: [CoverageGrid, ProjectCard, LoadState, RouterLink],
  template: `
    <!-- Présentation -->
    <section class="hero">
      <div class="intro rise">
        <p class="status"><span class="live" aria-hidden="true"></span>{{ profile.status }}</p>
        <h1>Je conçois des logiciels solides et des systèmes de données intelligents, <span class="soft">de l'architecture jusqu'à la production.</span></h1>
        <p class="lead">
          Je m'appelle {{ profile.shortName }}. Je couvre les cinq blocs de mon titre RNCP 39765 :
          architecture logicielle, gestion de projet, CI/CD, cloud, et données décisionnelles avec
          automatisation par l'IA, le bloc que je suis en train de suivre. Chaque compétence
          présentée ici renvoie au projet qui la prouve.
        </p>
        <p class="actions">
          <a class="btn btn-primary" routerLink="/projets">Voir les études de cas <span aria-hidden="true">→</span></a>
          <a class="btn btn-ghost" routerLink="/" fragment="contact">Me contacter</a>
          @if (profile.cv) {
            <a class="btn btn-ghost" [href]="profile.cv" download>Télécharger mon CV</a>
          }
        </p>
      </div>

      <!-- Carte "fichier de profil", façon éditeur de code -->
      <figure class="code panel rise" style="animation-delay: 120ms" aria-label="Résumé du profil">
        <div class="code-bar"><span></span><span></span><span></span><em>profil.yml</em></div>
        <pre><code><span class="k">nom</span>: <span class="s">{{ profile.fullName }}</span>
<span class="k">poste</span>: <span class="s">{{ profile.role }}</span>
<span class="k">formation</span>: <span class="s">RNCP 39765, niveau 7</span>
<span class="k">recherche</span>: <span class="s">stage</span>
<span class="k">vise</span>:
  - <span class="s">architecture logicielle</span>
  - <span class="s">gestion de projet</span>
  - <span class="s">DevOps et cloud</span>
  - <span class="s">données et IA</span>  <span class="c"># en cours</span>
<span class="k">stack</span>: [<span class="s">Java</span>, <span class="s">Spring Boot</span>, <span class="s">Angular</span>,
        <span class="s">Docker</span>, <span class="s">Terraform</span>, <span class="s">Spark</span>, <span class="s">Python</span>]</code></pre>
      </figure>
    </section>

    <!-- Chiffres -->
    <dl class="numbers">
      <div><dt>Projets documentés</dt><dd>{{ projects.hasValue() ? projects.value().length : '—' }}</dd></div>
      <div><dt>Compétences RNCP prouvées</dt><dd>{{ matrix.hasValue() ? proven() + ' / ' + total() : '—' }}</dd></div>
      <div><dt>Technologies utilisées</dt><dd>{{ projects.hasValue() ? techCount() : '—' }}</dd></div>
      <div><dt>Blocs du référentiel couverts</dt><dd>{{ matrix.hasValue() ? blocksCovered() + ' / 5' : '—' }}</dd></div>
    </dl>

    <!-- Les 5 blocs du titre RNCP -->
    <section class="section">
      <p class="eyebrow">01 / Ce que je fais</p>
      <h2 class="section-title">Cinq blocs de compétences, du code à la donnée</h2>
      <p class="section-lead">
        Les cinq blocs du titre RNCP 39765, chacun relié aux projets qui le prouvent.
        Le bloc 5, données et IA, est celui que je suis en ce moment.
      </p>
      <div class="blocks">
        @for (b of blocks; track b.code) {
          <a class="block panel" [class.current]="b.current" [style.--c]="'var(--' + b.code.toLowerCase() + ')'"
             routerLink="/competences" [fragment]="b.code">
            <span class="top">
              <span class="bcode">{{ b.code }}</span>
              @if (b.current) { <span class="now">En cours</span> }
            </span>
            <h3>{{ b.name }}</h3>
            <p>{{ b.text }}</p>
            <span class="tags">@for (t of b.tags; track t) { <span class="chip">{{ t }}</span> }</span>
            <span class="foot">
              @if (coverage().get(b.code); as c) { {{ c.proven }} / {{ c.total }} compétences prouvées }
              @else { Voir les compétences }
              <span aria-hidden="true">→</span>
            </span>
          </a>
        }
      </div>
    </section>

    <!-- Études de cas -->
    <section class="section">
      <div class="head">
        <div>
          <p class="eyebrow">02 / Études de cas</p>
          <h2 class="section-title">Projets sélectionnés</h2>
        </div>
        <a class="all" routerLink="/projets">Tous les projets →</a>
      </div>
      <app-load-state [loading]="projects.isLoading()" [error]="projects.error()" [skeleton]="true" />
      <div class="featured">
        @for (p of featured(); track p.slug; let i = $index) {
          <app-project-card class="rise" [style.animation-delay.ms]="i * 70" [project]="p" [index]="i + 1" />
        }
      </div>
    </section>

    <!-- Référentiel -->
    <section class="section rncp">
      <div>
        <p class="eyebrow">03 / Référentiel</p>
        <h2 class="section-title">Mes compétences, mesurées comme une couverture de tests</h2>
        <p>
          Le titre RNCP 39765 compte 31 compétences réparties en 5 blocs. Une case verte signifie qu'au moins
          un projet la démontre, avec la preuve écrite. Les cases vides sont ma feuille de route.
        </p>
        <a class="btn btn-ghost" routerLink="/competences">Voir le détail des compétences</a>
      </div>
      <div class="panel cov">
        <app-load-state [loading]="matrix.isLoading()" [error]="matrix.error()" />
        @if (matrix.hasValue()) { <app-coverage-grid [blocks]="matrix.value()" /> }
      </div>
    </section>

    <!-- Contact -->
    <section class="section" id="contact">
      <div class="contact panel">
        <p class="eyebrow">04 / Contact</p>
        <h2 class="section-title">Vous cherchez un stagiaire motivé ?</h2>
        <p>Je réponds rapidement. Le plus simple est de me laisser un message.</p>
        <p class="actions">
          @if (profile.email) {
            <a class="btn btn-primary" [href]="'mailto:' + profile.email">{{ profile.email }}</a>
          }
          @if (profile.linkedin) { <a class="btn btn-ghost" [href]="profile.linkedin" rel="noopener">LinkedIn</a> }
          <a class="btn btn-ghost" [href]="profile.github" rel="noopener">GitHub</a>
          <a class="btn btn-ghost" [href]="profile.gitlab" rel="noopener">GitLab</a>
          @if (profile.cv) { <a class="btn btn-ghost" [href]="profile.cv" download>CV (PDF)</a> }
        </p>
      </div>
    </section>
  `,
  styles: `
    .hero {
      display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 3.5rem; align-items: center;
      padding: 6rem 0 3.5rem;
    }
    .status {
      display: inline-flex; align-items: center; gap: .55rem; margin: 0 0 1.6rem;
      font-family: var(--mono); font-size: .78rem; color: var(--ink-soft);
      border: 1px solid var(--rule-strong); border-radius: 999px; padding: .3rem .8rem;
    }
    .live { width: .5rem; height: .5rem; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
    h1 { font-size: clamp(2.3rem, 4.6vw, 3.5rem); line-height: 1.04; letter-spacing: -.045em; font-weight: 650; margin: 0 0 1.5rem; }
    .soft { color: var(--slate); }
    .lead { font-size: 1.13rem; max-width: 54ch; margin: 0 0 2rem; }
    .actions { display: flex; flex-wrap: wrap; gap: .7rem; margin: 0; }

    .code { margin: 0; overflow: hidden; }
    .code-bar { display: flex; align-items: center; gap: .4rem; padding: .7rem .9rem; border-bottom: 1px solid var(--rule); }
    .code-bar span { width: .62rem; height: .62rem; border-radius: 50%; background: var(--rule-strong); }
    .code-bar em { margin-left: .5rem; font-family: var(--mono); font-style: normal; font-size: .75rem; color: var(--slate); }
    pre { margin: 0; padding: 1.2rem 1.3rem 1.4rem; font-family: var(--mono); font-size: .82rem; line-height: 1.85; overflow-x: auto; color: var(--ink-soft); }
    .k { color: var(--cobalt); }
    .s { color: var(--pass-ink); }

    .numbers {
      display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 1.6rem 0;
      border-block: 1px solid var(--rule);
    }
    .numbers div { padding: 0 1.4rem; border-left: 1px solid var(--rule); }
    .numbers div:first-child { border-left: 0; padding-left: 0; }
    .numbers dd { margin: 0; color: var(--ink); font-size: 1.9rem; font-weight: 650; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
    .numbers dt { font-size: .85rem; color: var(--slate); order: 2; }
    .numbers div { display: flex; flex-direction: column-reverse; }

    .c { color: var(--slate); }

    .blocks { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1.2rem; }
    .block { grid-column: span 2; position: relative; overflow: hidden; padding: 1.5rem; display: flex; flex-direction: column; gap: .55rem;
      color: inherit; text-decoration: none; transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease; }
    .block:nth-child(4), .block:nth-child(5) { grid-column: span 3; }
    .block::before { content: ''; position: absolute; inset: 0 0 auto; height: 3px; background: var(--c); }
    .block:hover { transform: translateY(-2px); border-color: var(--rule-strong); box-shadow: var(--shadow-hover); }
    .block.current { border-color: color-mix(in srgb, var(--c) 55%, transparent);
      background: radial-gradient(26rem 12rem at 100% 0%, color-mix(in srgb, var(--c) 14%, transparent), transparent 70%), var(--card); }
    .top { display: flex; align-items: center; justify-content: space-between; }
    .bcode { font-family: var(--mono); font-size: .8rem; font-weight: 600; color: var(--c); letter-spacing: .04em; }
    .now { font-family: var(--mono); font-size: .7rem; font-weight: 600; text-transform: uppercase; letter-spacing: .05em;
      color: var(--c); border: 1px solid currentColor; border-radius: 999px; padding: .1rem .55rem; }
    .block h3 { font-size: 1.1rem; margin: .2rem 0 0; letter-spacing: -.01em; }
    .block p { margin: 0; font-size: .95rem; }
    .tags { display: flex; flex-wrap: wrap; gap: .35rem; margin-top: auto; padding-top: .6rem; }
    .foot { display: flex; justify-content: space-between; gap: .5rem; padding-top: .9rem; margin-top: .3rem;
      border-top: 1px solid var(--rule); font-family: var(--mono); font-size: .76rem; color: var(--slate); }
    .block:hover .foot { color: var(--c); }

    .featured { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; }
    .head { display: flex; justify-content: space-between; align-items: end; gap: 1rem; margin-bottom: 2rem; }
    .head .section-title { margin: 0; }
    .all { color: var(--ink-soft); text-decoration: none; font-weight: 500; white-space: nowrap; }
    .all:hover { color: var(--accent); }

    .rncp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem; align-items: center; }
    .rncp p:not(.eyebrow) { margin: 0 0 1.6rem; }
    .cov { padding: 1.6rem 1.7rem; }

    .contact { padding: 3rem; text-align: center; background:
      radial-gradient(30rem 14rem at 50% 0%, var(--accent-soft), transparent 70%), var(--card); }
    .contact p:not(.eyebrow):not(.actions) { margin: 0 0 1.8rem; }
    .contact .actions { justify-content: center; }

    @media (max-width: 900px) {
      .hero, .rncp { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; }
      .hero { padding-top: 3rem; }
      .featured, .blocks { grid-template-columns: 1fr; }
      .block, .block:nth-child(4), .block:nth-child(5) { grid-column: auto; }
      .numbers { grid-template-columns: repeat(2, 1fr); row-gap: 1.4rem; }
      .numbers div:nth-child(3) { border-left: 0; padding-left: 0; }
      .contact { padding: 2rem 1.3rem; }
    }
  `,
})
export default class Home {
  private readonly api = inject(PortfolioApi);
  protected readonly profile = PROFILE;
  protected readonly matrix = this.api.competenceMatrix();
  protected readonly projects = this.api.projects();
  protected readonly featured = computed(() => (this.projects.value() ?? []).filter((p) => p.featured));

  private readonly competences = computed(() => (this.matrix.value() ?? []).flatMap((b) => b.competences));
  protected readonly total = computed(() => this.competences().length);
  protected readonly proven = computed(() => this.competences().filter((c) => c.projects.length > 0).length);
  protected readonly blocksCovered = computed(
    () => (this.matrix.value() ?? []).filter((b) => b.competences.some((c) => c.projects.length > 0)).length,
  );
  protected readonly techCount = computed(
    () => new Set((this.projects.value() ?? []).flatMap((p) => p.technologies)).size,
  );

  /** Compétences prouvées / total, par bloc (quand l'API a répondu). */
  protected readonly coverage = computed(() => new Map(
    (this.matrix.value() ?? []).map((b) => [b.code, {
      proven: b.competences.filter((c) => c.projects.length > 0).length,
      total: b.competences.length,
    }]),
  ));

  /** Les 5 blocs du titre RNCP 39765. Écrits ici pour s'afficher sans attendre le serveur. */
  protected readonly blocks = [
    {
      code: 'BC01', name: 'Architecture logicielle', current: false,
      text: "Analyser le besoin, choisir les technologies, modéliser les données et concevoir des API REST pilotées par les tests.",
      tags: ['Java', 'Spring Boot', 'UML', 'JUnit'],
    },
    {
      code: 'BC02', name: 'Gestion de projet', current: false,
      text: "Planifier un projet numérique, coordonner une équipe, suivre des indicateurs et animer les revues.",
      tags: ['Planification', 'Revues', 'Indicateurs'],
    },
    {
      code: 'BC03', name: 'Intégration et déploiement continus', current: false,
      text: "Pipelines CI/CD avec contrôles qualité bloquants, tests automatisés et conteneurs Docker.",
      tags: ['Docker', 'GitHub Actions', 'GitLab CI'],
    },
    {
      code: 'BC04', name: 'Cloud', current: false,
      text: "Infrastructure AWS décrite en Terraform, analysée avant chaque déploiement, supervisée et sécurisée.",
      tags: ['AWS', 'Terraform'],
    },
    {
      code: 'BC05', name: 'Données décisionnelles et IA', current: true,
      text: "Concevoir et optimiser des architectures de données décisionnelles, et automatiser les processus et flux métier par l'apport de l'IA. Premier jalon : une plateforme big data en architecture médaillon sur Hadoop et Spark.",
      tags: ['Hadoop', 'Spark', 'Python', 'ETL', 'IA'],
    },
  ];
}