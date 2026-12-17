-- V3 : les projets existants (github.com/RUMTD) et les compétences qu'ils prouvent.
-- end_date = date du dernier commit ; start_date à compléter par toi.
-- task-manager et DeployFast-taskmanager sont fusionnés : c'est le même projet (garde un seul dépôt).

INSERT INTO project (slug, title, tagline, description, context, start_date, end_date, repository_url, demo_url, featured, display_order) VALUES
('portfolio', 'Ce portfolio', 'Application full-stack Spring Boot 4 / Angular, pensée comme une vitrine du référentiel RNCP.',
 'API REST Spring Boot 4 (Java 21) découpée par fonctionnalité, schéma versionné avec Flyway, front Angular avec composants standalone et signals. Chaque compétence revendiquée est reliée à une preuve concrète dans un projet. Le projet évolue par phases : back-office sécurisé, déploiement cloud, observabilité.',
 'PERSONNEL', DATE '2026-12-14', NULL, 'https://github.com/RUMTD/portfolio', NULL, TRUE, 1),

('deployfast-task-manager', 'DeployFast — Task Manager', 'API de gestion de tâches livrée avec une chaîne CI/CD complète et un quality gate.',
 'API REST sécurisée (Spring Security, JWT, BCrypt) de gestion de tâches par utilisateur. Le cœur du projet est la chaîne d''intégration continue : compilation et lint Checkstyle, tests unitaires et de contrôleurs avec seuil de couverture JaCoCo, analyse SonarCloud, scan de sécurité, puis construction de l''image Docker et déploiement en staging via Docker Compose.',
 'ACADEMIQUE', NULL, DATE '2026-03-09', 'https://github.com/RUMTD/DeployFast-taskmanager', NULL, TRUE, 2),

('ecomove-platform', 'EcoMove', 'Plateforme B2B de covoiturage domicile-travail avec réservation de trajets.',
 'API de réservation de trajets pour les salariés d''une entreprise. Règles métier explicites portées par des exceptions dédiées (plus de places disponibles, réservation interdite). Sécurité JWT, PostgreSQL en production et H2 en test, documentation OpenAPI et collection Postman. Pipeline GitHub Actions : tests, analyse SonarQube avec quality gate, build puis déploiement en staging.',
 'ACADEMIQUE', NULL, DATE '2026-03-08', 'https://github.com/RUMTD/ecomove-platform', NULL, TRUE, 3),

('suivi-academique', 'Suivi académique', 'Gestion des cours, salles, personnels et programmations d''un établissement.',
 'API de gestion académique : cours, salles, personnel, programmation et affectations (clé composite). Mapping entité/DTO avec MapStruct, journalisation transverse par programmation orientée aspect (AOP), fichiers de logs par niveau avec rotation Logback, profils dev/test/prod. Image Docker construite et publiée sur Docker Hub par GitHub Actions.',
 'ACADEMIQUE', NULL, DATE '2025-12-19', 'https://github.com/RUMTD/conteneurisation_suivie_academique', NULL, FALSE, 4),

('api-gestion-produit', 'API de gestion de produits', 'Première API REST CRUD avec recherche, filtre par catégorie et documentation Swagger.',
 'Premier projet Spring Boot : opérations CRUD sur un catalogue, recherche par nom, filtre par catégorie et endpoint de santé. Documentation interactive OpenAPI et Javadoc.',
 'ACADEMIQUE', NULL, DATE '2025-11-16', 'https://github.com/RUMTD/api-gestion-produit', NULL, FALSE, 5);

-- Technologies de chaque projet
INSERT INTO project_technology (project_id, technology_id)
SELECT p.id, t.id FROM project p JOIN technology t ON
   (p.slug = 'portfolio' AND t.name IN ('Java', 'TypeScript', 'Spring Boot', 'Spring Data JPA', 'Angular', 'PostgreSQL', 'H2', 'Flyway', 'Docker', 'Docker Compose', 'GitHub Actions', 'Maven', 'JUnit 5', 'Mockito'))
OR (p.slug = 'deployfast-task-manager' AND t.name IN ('Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'JWT', 'BCrypt', 'PostgreSQL', 'H2', 'Docker', 'Docker Compose', 'GitHub Actions', 'Maven', 'JUnit 5', 'Mockito', 'JaCoCo', 'SonarQube', 'Checkstyle'))
OR (p.slug = 'ecomove-platform' AND t.name IN ('Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'JWT', 'PostgreSQL', 'H2', 'OpenAPI / Swagger', 'Docker', 'Docker Compose', 'GitHub Actions', 'Maven', 'JUnit 5', 'Mockito', 'JaCoCo', 'SonarQube', 'Postman'))
OR (p.slug = 'suivi-academique' AND t.name IN ('Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'JWT', 'MapStruct', 'MySQL', 'H2', 'OpenAPI / Swagger', 'Docker', 'Docker Compose', 'GitHub Actions', 'Maven', 'JUnit 5'))
OR (p.slug = 'api-gestion-produit' AND t.name IN ('Java', 'Spring Boot', 'OpenAPI / Swagger', 'Maven'));

-- Compétences prouvées, avec la preuve
INSERT INTO project_competence (project_id, competence_id, evidence)
SELECT p.id, c.id, v.evidence
FROM (VALUES
    ('portfolio', 'BC01-C3', 'Architecture API REST découpée par fonctionnalité (project, competence, technology), DTO immuables, séparation contrôleur / service / repository, front Angular séparé.'),
    ('portfolio', 'BC01-C5', 'Modèle relationnel versionné avec Flyway, dont une association N-N enrichie (projet, compétence, preuve).'),
    ('portfolio', 'BC01-C6', 'Tests unitaires du service (Mockito), tests de la couche web (@WebMvcTest) et test d''intégration sur la base migrée.'),
    ('portfolio', 'BC03-C1', 'Pipeline GitHub Actions : build et tests du back et du front, puis construction des images Docker.'),
    ('portfolio', 'BC03-C5', 'README, guide d''architecture et décisions techniques documentés dans le dépôt.'),

    ('deployfast-task-manager', 'BC01-C3', 'Architecture en couches (controller, service et implémentation, repository), DTO de requête et de réponse, gestion centralisée des erreurs.'),
    ('deployfast-task-manager', 'BC03-C1', 'Workflow GitHub Actions en plusieurs jobs : build et lint, tests et couverture, analyse SonarCloud, scan de sécurité, image Docker et déploiement staging.'),
    ('deployfast-task-manager', 'BC03-C2', 'Tests unitaires du service et tests des contrôleurs (authentification et tâches) exécutés à chaque push, rapport JaCoCo avec seuil de couverture.'),
    ('deployfast-task-manager', 'BC03-C3', 'Job de scan de sécurité dans le pipeline, authentification JWT stateless et mots de passe hachés avec BCrypt.'),
    ('deployfast-task-manager', 'BC03-C4', 'Checkstyle bloquant dans le pipeline et quality gate SonarCloud.'),
    ('deployfast-task-manager', 'BC03-C5', 'README détaillé : démarrage, variables d''environnement, description du pipeline.'),

    ('ecomove-platform', 'BC01-C2', 'Traduction des règles métier du covoiturage (capacité des trajets, droits de réservation) en exceptions métier dédiées.'),
    ('ecomove-platform', 'BC01-C3', 'API REST sécurisée par JWT, profils PostgreSQL / H2, contrat d''API documenté avec OpenAPI.'),
    ('ecomove-platform', 'BC03-C1', 'Pipeline GitHub Actions : tests, analyse SonarQube, build puis déploiement en staging.'),
    ('ecomove-platform', 'BC03-C2', 'Tests unitaires du service de réservation et tests d''intégration du contrôleur avec une configuration de sécurité de test.'),
    ('ecomove-platform', 'BC03-C4', 'Quality gate défini : couverture minimale 80 %, zéro bug critique, zéro vulnérabilité, duplication sous 3 %.'),
    ('ecomove-platform', 'BC03-C5', 'Documentation de la chaîne CI/CD et collection Postman de l''API.'),

    ('suivi-academique', 'BC01-C5', 'Modèle de données à cinq entités dont une association avec clé composite (Affectation).'),
    ('suivi-academique', 'BC01-C3', 'Mapping entité / DTO avec MapStruct, configuration par profils dev, test et prod.'),
    ('suivi-academique', 'BC03-C1', 'Image Docker construite et publiée sur Docker Hub par GitHub Actions, lancement avec Docker Compose.'),
    ('suivi-academique', 'BC04-C4', 'Journalisation transverse par AOP et filtre HTTP, fichiers de logs séparés par niveau avec rotation, Spring Boot Actuator.'),

    ('api-gestion-produit', 'BC03-C5', 'Documentation interactive OpenAPI / Swagger et Javadoc générée.')
) AS v (slug, competence_code, evidence)
JOIN project p ON p.slug = v.slug
JOIN competence c ON c.code = v.competence_code;

-- Points forts affichés en tête de la page projet
INSERT INTO project_highlight (project_id, sort_order, content)
SELECT p.id, v.sort_order, v.content
FROM (VALUES
    ('portfolio', 0, 'Spring Boot 4.1 et Java 21, Angular avec signals'),
    ('portfolio', 1, 'Matrice de compétences RNCP générée depuis la base'),
    ('portfolio', 2, 'Schéma versionné avec Flyway, tests à trois niveaux'),
    ('deployfast-task-manager', 0, 'Pipeline CI/CD en cinq étapes, du lint au déploiement staging'),
    ('deployfast-task-manager', 1, 'Quality gate SonarCloud et Checkstyle bloquants'),
    ('deployfast-task-manager', 2, 'Authentification JWT stateless'),
    ('ecomove-platform', 0, 'Règles métier explicites portées par des exceptions dédiées'),
    ('ecomove-platform', 1, 'Quality gate exigeant : 80 % de couverture, zéro vulnérabilité'),
    ('ecomove-platform', 2, 'API documentée avec OpenAPI et Postman'),
    ('suivi-academique', 0, 'Journalisation transverse par AOP'),
    ('suivi-academique', 1, 'Image Docker publiée automatiquement sur Docker Hub'),
    ('api-gestion-produit', 0, 'Premier CRUD REST documenté avec Swagger')
) AS v (slug, sort_order, content)
JOIN project p ON p.slug = v.slug;
