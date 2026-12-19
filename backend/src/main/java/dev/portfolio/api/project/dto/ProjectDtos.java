package dev.portfolio.api.project.dto;

import dev.portfolio.api.project.ProjectContext;
import dev.portfolio.api.technology.TechnologyCategory;

import java.time.LocalDate;
import java.util.List;

/**
 * Les DTO (Data Transfer Objects) sont ce que l'API renvoie.
 * On n'expose JAMAIS les entités JPA directement : on contrôle le contrat JSON,
 * on évite les boucles infinies (projet -> compétence -> projet...) et le lazy loading hors transaction.
 *
 * Les "record" Java sont immuables et génèrent constructeur, getters, equals/hashCode et toString.
 */
public final class ProjectDtos {

    private ProjectDtos() {
    }

    /** Version légère pour la liste des projets. */
    public record ProjectSummary(
            String slug,
            String title,
            String tagline,
            ProjectContext context,
            boolean featured,
            LocalDate startDate,
            LocalDate endDate,
            List<String> technologies,
            List<String> blocks,
            Metric headline
    ) {
    }

    /** Version complète pour la page de détail. */
    public record ProjectDetail(
            String slug,
            String title,
            String tagline,
            String description,
            ProjectContext context,
            LocalDate startDate,
            LocalDate endDate,
            String repositoryUrl,
            String demoUrl,
            List<String> highlights,
            List<TechnologyDto> technologies,
            List<CompetenceEvidence> competences,
            String challenge,
            String role,
            List<Metric> metrics,
            List<Step> steps
    ) {
    }

    /** Chiffre clé : "5" + "DataNodes HDFS". */
    public record Metric(String value, String label) {
    }

    /** Étape du schéma "Comment ça marche". */
    public record Step(String title, String detail) {
    }

    public record TechnologyDto(String name, TechnologyCategory category) {
    }

    public record CompetenceEvidence(String code, String label, String blockCode, String evidence) {
    }
}