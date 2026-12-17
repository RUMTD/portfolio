import { Routes } from '@angular/router';

// loadComponent = lazy loading : le code de chaque page n'est téléchargé que lorsqu'on y va.
export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home'), title: 'Ruben Magdiel DJAKOU TCHUETKA — Architecture et développement logiciel' },
  { path: 'projets', loadComponent: () => import('./features/projects/project-list'), title: 'Projets' },
  { path: 'projets/:slug', loadComponent: () => import('./features/projects/project-detail'), title: 'Projet' },
  { path: 'competences', loadComponent: () => import('./features/competences/competences'), title: 'Compétences RNCP' },
  { path: '**', redirectTo: '' },
];
