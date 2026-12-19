-- V5 : chaque projet devient une étude de cas.
-- Le défi (challenge), mon rôle (role), des chiffres clés (project_metric)
-- et un schéma "Comment ça marche" (project_step).
-- Les chiffres viennent des descriptions et des dépôts : rien n'est inventé.
-- Les rôles laissés à NULL sont à compléter (voir le guide).

ALTER TABLE project ADD COLUMN challenge VARCHAR(1000);
ALTER TABLE project ADD COLUMN role VARCHAR(300);

CREATE TABLE project_metric (
                                project_id   BIGINT       NOT NULL REFERENCES project (id) ON DELETE CASCADE,
                                sort_order   INTEGER      NOT NULL,
                                metric_value VARCHAR(20)  NOT NULL,
                                label        VARCHAR(120) NOT NULL,
                                PRIMARY KEY (project_id, sort_order)
);

CREATE TABLE project_step (
                              project_id BIGINT       NOT NULL REFERENCES project (id) ON DELETE CASCADE,
                              sort_order INTEGER      NOT NULL,
                              title      VARCHAR(80)  NOT NULL,
                              detail     VARCHAR(300),
                              PRIMARY KEY (project_id, sort_order)
);

-- Le défi de chaque projet
UPDATE project SET challenge = 'Montrer à un recruteur, preuve à l''appui, ce que je sais faire : chaque compétence du titre RNCP 39765 renvoie au projet qui la démontre, et le site lui-même est un exemple de code testé et déployé.',
                   role = 'Seul, de la conception à la mise en ligne : modèle de données, API, front, CI et déploiement.'
WHERE slug = 'portfolio';
UPDATE project SET challenge = 'Livrer une API sans régression : aucun code n''atteint l''environnement de staging sans avoir passé le lint, les tests, le seuil de couverture et l''analyse de qualité.'
WHERE slug = 'deployfast-task-manager';
UPDATE project SET challenge = 'Permettre aux salariés d''une entreprise de réserver un covoiturage domicile-travail, avec des règles métier strictes : pas de réservation sans place disponible, ni de réservation interdite.'
WHERE slug = 'ecomove-platform';
UPDATE project SET challenge = 'Organiser la vie d''un établissement : quels cours, dans quelles salles, avec quel personnel et à quel moment.'
WHERE slug = 'suivi-academique';
UPDATE project SET challenge = 'Premier projet Spring Boot : exposer un catalogue de produits par une API REST propre, cherchable et documentée.'
WHERE slug = 'api-gestion-produit';
UPDATE project SET challenge = 'Rendre l''infrastructure d''AgriCam reproductible et sûre : la décrire en code, la vérifier automatiquement, et ne rien déployer sans relecture.'
WHERE slug = 'agricam-infra';
UPDATE project SET challenge = 'Donner à un industriel une vue fiable de sa logistique en rassemblant des données dispersées : commandes, produits, clients, logs web et capteurs.',
                   role = 'Architecture cible, plateforme du lot 1 (cluster Hadoop et Spark sous Docker) et relecture des merge requests des lots 6 à 9.'
WHERE slug = 'plateforme-big-data';

-- Chiffres clés (le premier s'affiche aussi sur la carte du projet)
INSERT INTO project_metric (project_id, sort_order, metric_value, label)
SELECT p.id, v.sort_order, v.metric_value, v.label
FROM (VALUES
          ('portfolio', 0, '31', 'compétences RNCP suivies'),
          ('portfolio', 1, '5', 'blocs du référentiel'),
          ('portfolio', 2, '3', 'niveaux de tests'),
          ('deployfast-task-manager', 0, '5', 'étapes de pipeline CI/CD'),
          ('deployfast-task-manager', 1, '2', 'contrôles qualité bloquants'),
          ('ecomove-platform', 0, '80 %', 'de couverture exigée'),
          ('ecomove-platform', 1, '0', 'vulnérabilité tolérée'),
          ('ecomove-platform', 2, '4', 'étapes de pipeline'),
          ('suivi-academique', 0, '5', 'domaines gérés'),
          ('suivi-academique', 1, '3', 'profils : dev, test, prod'),
          ('agricam-infra', 0, '4', 'services AWS en code'),
          ('agricam-infra', 1, '4', 'étapes de pipeline'),
          ('agricam-infra', 2, '0', 'bucket S3 public'),
          ('plateforme-big-data', 0, '5', 'DataNodes HDFS'),
          ('plateforme-big-data', 1, '3', 'couches Bronze, Silver, Gold'),
          ('plateforme-big-data', 2, '5', 'personnes dans l''équipe'),
          ('plateforme-big-data', 3, '4', 'lots relus et fusionnés')
     ) AS v (slug, sort_order, metric_value, label)
         JOIN project p ON p.slug = v.slug;

-- Schéma "Comment ça marche"
INSERT INTO project_step (project_id, sort_order, title, detail)
SELECT p.id, v.sort_order, v.title, v.detail
FROM (VALUES
          ('portfolio', 0, 'Angular', 'Front servi par Netlify, qui relaie les appels /api'),
          ('portfolio', 1, 'Spring Boot', 'API REST dans un conteneur Docker, sur Render'),
          ('portfolio', 2, 'PostgreSQL', 'Base Neon, schéma versionné par Flyway'),
          ('portfolio', 3, 'GitHub Actions', 'Tests du back et du front à chaque push'),
          ('deployfast-task-manager', 0, 'Build et lint', 'Compilation Maven et règles Checkstyle'),
          ('deployfast-task-manager', 1, 'Tests', 'JUnit et Mockito, seuil de couverture JaCoCo'),
          ('deployfast-task-manager', 2, 'SonarCloud', 'Quality gate bloquant'),
          ('deployfast-task-manager', 3, 'Sécurité', 'Scan des vulnérabilités'),
          ('deployfast-task-manager', 4, 'Staging', 'Image Docker déployée avec Docker Compose'),
          ('ecomove-platform', 0, 'Tests', 'JUnit et Mockito sur H2'),
          ('ecomove-platform', 1, 'SonarQube', '80 % de couverture, zéro vulnérabilité'),
          ('ecomove-platform', 2, 'Build', 'Image Docker de l''API'),
          ('ecomove-platform', 3, 'Staging', 'Déploiement automatique avec PostgreSQL'),
          ('suivi-academique', 0, 'API Spring Boot', 'Mapping MapStruct, journalisation par AOP'),
          ('suivi-academique', 1, 'GitHub Actions', 'Construction de l''image à chaque push'),
          ('suivi-academique', 2, 'Docker Hub', 'Image publiée, prête à être lancée'),
          ('agricam-infra', 0, 'Validate', 'Vérification du code Terraform'),
          ('agricam-infra', 1, 'Checkov', 'Analyse de sécurité de l''infrastructure'),
          ('agricam-infra', 2, 'Plan', 'Changements conservés en artefact pour relecture'),
          ('agricam-infra', 3, 'Apply manuel', 'Déploiement après validation humaine'),
          ('agricam-infra', 4, 'AWS', 'VPC, EC2 avec Nginx, S3 privé'),
          ('plateforme-big-data', 0, 'Ingestion', 'Commandes, produits, clients, logs web, capteurs'),
          ('plateforme-big-data', 1, 'Bronze', 'Données brutes sur HDFS'),
          ('plateforme-big-data', 2, 'Silver', 'Données nettoyées par PySpark sur YARN'),
          ('plateforme-big-data', 3, 'Gold', 'Indicateurs prêts pour le pilotage')
     ) AS v (slug, sort_order, title, detail)
         JOIN project p ON p.slug = v.slug;