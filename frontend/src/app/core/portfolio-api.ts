import { httpResource } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { CompetenceBlock, ProjectDetail, ProjectSummary } from './models';

/**
 * Point d'accès unique à l'API. Les composants ne connaissent jamais les URL.
 *
 * httpResource (Angular 22) : une requête HTTP exposée sous forme de signals.
 *   res.value()     -> les données (undefined tant que rien n'est arrivé)
 *   res.isLoading() -> true pendant le chargement
 *   res.error()     -> l'erreur éventuelle
 * Si un signal utilisé dans l'URL change (ex : le slug), la requête est relancée toute seule.
 *
 * Les URL sont relatives (/api/...) : en dev, ng serve les redirige vers Spring Boot
 * grâce à proxy.conf.json ; en prod, c'est nginx qui le fait.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioApi {
  private readonly base = '/api/v1';

  projects(block?: Signal<string | null>) {
    return httpResource<ProjectSummary[]>(() => {
      const selected = block?.();
      const params: Record<string, string> = selected ? { block: selected } : {};
      return { url: `${this.base}/projects`, params };
    });
  }

  project(slug: Signal<string>) {
    return httpResource<ProjectDetail>(() => `${this.base}/projects/${slug()}`);
  }

  competenceMatrix() {
    return httpResource<CompetenceBlock[]>(() => `${this.base}/competence-blocks`);
  }
}
