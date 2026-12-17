# Portfolio — Spring Boot 4 / Angular 22

Portfolio full-stack d'un étudiant en architecture et développement logiciel. Chaque compétence du titre
**RNCP 39765 « Expert en Architecture et Développement Logiciel »** est reliée au projet qui la prouve.

| Couche | Technologies |
|---|---|
| API | Java 21, Spring Boot 4.1, Spring Data JPA, Flyway, Bean Validation, Actuator |
| Base | PostgreSQL 17 (prod), H2 en mémoire (dev et tests) |
| Front | Angular 22 (composants standalone, signals, `httpResource`, lazy loading) |
| Tests | JUnit 5, Mockito, `@WebMvcTest`, `@SpringBootTest`, Vitest |
| Livraison | Docker multi-étapes, Docker Compose, nginx, GitHub Actions |

## Démarrer

**En développement** (deux terminaux) :

```bash
# Terminal 1 — API sur http://localhost:8080 (base H2 en mémoire, rien à installer)
cd backend
mvn spring-boot:run

# Terminal 2 — front sur http://localhost:4200 (les appels /api sont redirigés vers 8080)
cd frontend
npm install
npm start
```

**Toute la stack avec Docker** :

```bash
docker compose up --build
# http://localhost:8081
```

## API

| Méthode | URL | Rôle |
|---|---|---|
| GET | `/api/v1/projects?block=BC03&technology=Docker` | Liste des projets (filtres optionnels) |
| GET | `/api/v1/projects/{slug}` | Détail d'un projet avec preuves de compétences |
| GET | `/api/v1/competence-blocks` | Matrice : blocs, compétences, projets qui les prouvent |
| GET | `/api/v1/technologies` | Technologies utilisées |
| GET | `/actuator/health` | État de l'application |

Les erreurs suivent le format standard *Problem Details* (RFC 9457).

## Architecture

```
backend/src/main/java/dev/portfolio/api
├── project/       entités Project, ProjectCompetence, service, contrôleur, DTO
├── competence/    blocs et compétences RNCP, matrice de couverture
├── technology/    technologies
└── common/        gestion des erreurs, CORS

frontend/src/app
├── core/          modèles TypeScript, accès API, libellés
├── shared/        composants réutilisables (grille de couverture, ligne de projet)
└── features/      une page = un dossier (home, projects, competences)
```

Le découpage est **par fonctionnalité** et non par couche technique : tout ce qui concerne
les projets est au même endroit. Voir [`docs/GUIDE.md`](docs/GUIDE.md) pour le détail et la feuille de route.

## Tests

```bash
cd backend && mvn verify                       # unitaires + web + intégration
cd frontend && npx ng test --watch=false       # Vitest
```
## Lien vers le portfolio
https://ruben-djakou.netlify.app/