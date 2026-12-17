-- V2 : référentiel RNCP39765 "Expert en Architecture et Développement Logiciel" (niveau 7, Groupe 3iL).
-- Les 5 blocs viennent de la fiche France Compétences.
-- Les libellés de compétences sont REFORMULÉS et la numérotation Cx est la nôtre :
-- remplace-les par les intitulés exacts du référentiel que ton école t'a remis.

INSERT INTO competence_block (code, title, description) VALUES
('BC01', 'Concevoir et modéliser l''architecture logicielle', 'De l''analyse du besoin à l''architecture cible : veille, faisabilité, choix technologiques, modélisation, spécifications.'),
('BC02', 'Manager les projets numériques', 'Planifier, coordonner une équipe, suivre des indicateurs, animer revues et retours d''expérience.'),
('BC03', 'Piloter l''intégration et le déploiement continu dans le SI', 'Pipelines CI/CD, conteneurisation, tests automatisés, DevSecOps, qualité de code, documentation.'),
('BC04', 'Optimiser le SI par l''apport du Cloud Computing', 'Services cloud, infrastructure as code, administration, supervision, sécurité cloud.'),
('BC05', 'Concevoir les architectures de données décisionnelles et automatiser par l''IA', 'Entrepôts et lacs de données, ETL, BI, RPA, machine learning et MLOps.');

INSERT INTO competence (code, label, block_id)
SELECT v.code, v.label, b.id
FROM (VALUES
    ('BC01-C1', 'Assurer une veille technologique et réglementaire', 'BC01'),
    ('BC01-C2', 'Analyser les besoins et étudier la faisabilité d''une solution', 'BC01'),
    ('BC01-C3', 'Concevoir l''architecture logicielle et choisir les technologies', 'BC01'),
    ('BC01-C4', 'Conduire des revues de conception avec les parties prenantes', 'BC01'),
    ('BC01-C5', 'Modéliser les données et les flux (UML)', 'BC01'),
    ('BC01-C6', 'Développer en pilotant par les tests (TDD)', 'BC01'),
    ('BC01-C7', 'Rédiger les spécifications et le cadrage du projet', 'BC01'),
    ('BC02-C1', 'Planifier et piloter un projet numérique', 'BC02'),
    ('BC02-C2', 'Coordonner une équipe projet', 'BC02'),
    ('BC02-C3', 'Suivre des indicateurs de performance', 'BC02'),
    ('BC02-C4', 'Accompagner la résolution de problèmes techniques et d''incidents', 'BC02'),
    ('BC02-C5', 'Conduire des points d''avancement réguliers', 'BC02'),
    ('BC02-C6', 'Animer ateliers, revues de code et retours d''expérience', 'BC02'),
    ('BC03-C1', 'Concevoir des pipelines CI/CD avec conteneurisation et orchestration', 'BC03'),
    ('BC03-C2', 'Automatiser les tests fonctionnels et non fonctionnels', 'BC03'),
    ('BC03-C3', 'Intégrer les pratiques de sécurité DevSecOps', 'BC03'),
    ('BC03-C4', 'Garantir la qualité du code (clean code, outils d''analyse)', 'BC03'),
    ('BC03-C5', 'Rédiger la documentation technique', 'BC03'),
    ('BC04-C1', 'Intégrer des services cloud via API en maîtrisant les coûts (FinOps)', 'BC04'),
    ('BC04-C2', 'Automatiser les ressources cloud (Terraform, Ansible)', 'BC04'),
    ('BC04-C3', 'Administrer une infrastructure cloud (Unix, scripts, Python)', 'BC04'),
    ('BC04-C4', 'Superviser et optimiser les performances', 'BC04'),
    ('BC04-C5', 'Définir une stratégie de sécurité cloud', 'BC04'),
    ('BC04-C6', 'Intégrer une blockchain et des smart contracts', 'BC04'),
    ('BC05-C1', 'Concevoir un entrepôt ou un lac de données', 'BC05'),
    ('BC05-C2', 'Mettre en œuvre des traitements ETL et big data', 'BC05'),
    ('BC05-C3', 'Produire des tableaux de bord décisionnels', 'BC05'),
    ('BC05-C4', 'Automatiser des processus par la RPA', 'BC05'),
    ('BC05-C5', 'Mettre en œuvre du machine learning et du MLOps', 'BC05'),
    ('BC05-C6', 'Superviser, maintenir et documenter les solutions', 'BC05'),
    ('BC05-C7', 'Mesurer l''impact de l''automatisation par des KPI', 'BC05')
) AS v (code, label, block_code)
JOIN competence_block b ON b.code = v.block_code;

INSERT INTO technology (name, category) VALUES
('Java', 'LANGAGE'),
('TypeScript', 'LANGAGE'),
('SQL', 'LANGAGE'),
('Spring Boot', 'BACKEND'),
('Spring Security', 'BACKEND'),
('Spring Data JPA', 'BACKEND'),
('JWT', 'SECURITE'),
('BCrypt', 'SECURITE'),
('MapStruct', 'BACKEND'),
('OpenAPI / Swagger', 'BACKEND'),
('Angular', 'FRONTEND'),
('PostgreSQL', 'DATA'),
('MySQL', 'DATA'),
('H2', 'DATA'),
('Flyway', 'DATA'),
('Docker', 'DEVOPS'),
('Docker Compose', 'DEVOPS'),
('GitHub Actions', 'DEVOPS'),
('Maven', 'DEVOPS'),
('JUnit 5', 'QUALITE'),
('Mockito', 'QUALITE'),
('JaCoCo', 'QUALITE'),
('SonarQube', 'QUALITE'),
('Checkstyle', 'QUALITE'),
('Postman', 'QUALITE');
