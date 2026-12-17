-- V4 : les projets GitLab (gitlab.com/djakoumagdiel) et les technologies qu'ils apportent.
-- Ils couvrent des compétences des blocs BC04 (cloud) et BC05 (données).

INSERT INTO technology (name, category) VALUES
('Python', 'LANGAGE'),
('Terraform', 'DEVOPS'),
('AWS', 'DEVOPS'),
('GitLab CI', 'DEVOPS'),
('Checkov', 'SECURITE'),
('Hadoop', 'DATA'),
('Spark', 'DATA'),
('Parquet', 'DATA'),
('pytest', 'QUALITE');

INSERT INTO project (slug, title, tagline, description, context, start_date, end_date, repository_url, demo_url, featured, display_order) VALUES
('agricam-infra', 'AgriCam — Infrastructure AWS', 'Infrastructure AWS décrite en Terraform et déployée par un pipeline GitLab CI avec analyse de sécurité.',
 'Infrastructure as Code de l''environnement de développement d''AgriCam : réseau privé (VPC, sous-réseau public, passerelle Internet), serveur EC2 avec Nginx, stockage S3 sans accès public. Un module séparé prépare l''état Terraform distant : bucket S3 chiffré et versionné, verrouillage par DynamoDB. Le pipeline GitLab CI enchaîne validation, analyse Checkov, plan conservé en artefact, puis application déclenchée manuellement après relecture.',
 'ACADEMIQUE', DATE '2026-05-15', DATE '2026-05-15', 'https://gitlab.com/djakoumagdiel/agricam-infra', NULL, TRUE, 4),

('plateforme-big-data', 'Plateforme Big Data Hadoop / Spark', 'Plateforme de pilotage logistique en architecture médaillon sur HDFS et Spark, réalisée en équipe de cinq.',
 'Prototype de plateforme de données pour un industriel : ingestion de commandes, produits, clients, logs web et capteurs, puis couches Bronze, Silver et Gold sur HDFS, traitements PySpark exécutés sur YARN et flux capteurs en streaming. Ma part : la proposition d''architecture cible, puis la plateforme du lot 1, avec une image Docker Hadoop et Spark, un cluster Docker Compose (HDFS à 5 DataNodes, YARN, History Server), les scripts d''initialisation HDFS (droits et quotas), de démarrage et de vérification, les tests de conformité et les guides de lancement. J''ai aussi relu et fusionné les merge requests des lots 6 à 9.',
 'ACADEMIQUE', DATE '2026-11-08', DATE '2026-12-14', 'https://gitlab.com/big_data_squad/big_data_pilotage_logistique_et_industriel', NULL, FALSE, 5);

-- Les anciens projets non mis en avant passent après les nouveaux
UPDATE project SET display_order = 6 WHERE slug = 'suivi-academique';
UPDATE project SET display_order = 7 WHERE slug = 'api-gestion-produit';

INSERT INTO project_technology (project_id, technology_id)
SELECT p.id, t.id FROM project p JOIN technology t ON
   (p.slug = 'agricam-infra' AND t.name IN ('Terraform', 'AWS', 'GitLab CI', 'Checkov'))
OR (p.slug = 'plateforme-big-data' AND t.name IN ('Python', 'Hadoop', 'Spark', 'Parquet', 'Docker', 'Docker Compose', 'GitLab CI', 'pytest'));

INSERT INTO project_competence (project_id, competence_id, evidence)
SELECT p.id, c.id, v.evidence
FROM (VALUES
    ('agricam-infra', 'BC04-C2', 'Réseau, serveur EC2 et stockage S3 décrits en Terraform, avec variables par environnement et sorties ; état distant préparé sur S3 avec verrouillage DynamoDB.'),
    ('agricam-infra', 'BC04-C5', 'SSH limité à l''IP de l''administrateur, bucket S3 sans aucun accès public, état Terraform chiffré et versionné, identifiants AWS fournis uniquement par les variables CI/CD.'),
    ('agricam-infra', 'BC03-C1', 'Pipeline GitLab CI en quatre étapes (validate, security, plan, deploy), plan conservé en artefact et application manuelle sur main.'),
    ('agricam-infra', 'BC03-C3', 'Analyse statique de sécurité du code Terraform avec Checkov intégrée au pipeline.'),

    ('plateforme-big-data', 'BC05-C1', 'Proposition de l''architecture cible : lac de données en architecture médaillon (landing, Bronze, Silver, Gold, rejets, audit) sur HDFS.'),
    ('plateforme-big-data', 'BC05-C2', 'Plateforme de traitement massif : HDFS à 5 DataNodes avec réplication et erasure coding, YARN et Spark, conteneurisés avec Docker Compose.'),
    ('plateforme-big-data', 'BC05-C6', 'Scripts de démarrage et de vérification de la plateforme, tests de conformité et guides de lancement pour l''équipe qui reprend le projet.'),
    ('plateforme-big-data', 'BC04-C3', 'Administration de la plateforme par scripts shell : initialisation de l''arborescence HDFS, droits par zone et quotas d''espace.'),
    ('plateforme-big-data', 'BC02-C6', 'Relecture et fusion des merge requests des lots 6 à 9 sur la branche dev d''une équipe de cinq.')
) AS v (slug, competence_code, evidence)
JOIN project p ON p.slug = v.slug
JOIN competence c ON c.code = v.competence_code;

INSERT INTO project_highlight (project_id, sort_order, content)
SELECT p.id, v.sort_order, v.content
FROM (VALUES
    ('agricam-infra', 0, 'Infrastructure AWS complète en Terraform'),
    ('agricam-infra', 1, 'Analyse de sécurité Checkov dans le pipeline'),
    ('agricam-infra', 2, 'Déploiement manuel après relecture du plan'),
    ('plateforme-big-data', 0, 'Cluster Hadoop et Spark conteneurisé : 5 DataNodes, YARN, History Server'),
    ('plateforme-big-data', 1, 'Architecture médaillon Bronze, Silver, Gold sur HDFS'),
    ('plateforme-big-data', 2, 'Projet en équipe de cinq, avec merge requests et CI GitLab')
) AS v (slug, sort_order, content)
JOIN project p ON p.slug = v.slug;
