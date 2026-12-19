package dev.portfolio.api.project;

import dev.portfolio.api.project.dto.ProjectDtos.CompetenceEvidence;
import dev.portfolio.api.project.dto.ProjectDtos.Metric;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectDetail;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectSummary;
import dev.portfolio.api.project.dto.ProjectDtos.Step;
import dev.portfolio.api.project.dto.ProjectDtos.TechnologyDto;
import dev.portfolio.api.technology.Technology;

import java.util.Comparator;
import java.util.List;

/**
 * Conversion entité -> DTO écrite à la main pour bien voir ce qui se passe.
 * (Tu as utilisé MapStruct dans suivi_academique : c'est l'outil qui génère ce code pour toi.)
 */
final class ProjectMapper {

    private ProjectMapper() {
    }

    static ProjectSummary toSummary(Project p) {
        List<String> technologies = p.getTechnologies().stream()
                .map(Technology::getName)
                .sorted()
                .toList();
        List<String> blocks = p.getCompetences().stream()
                .map(pc -> pc.getCompetence().getBlock().getCode())
                .distinct()
                .sorted()
                .toList();
        return new ProjectSummary(p.getSlug(), p.getTitle(), p.getTagline(), p.getContext(),
                p.isFeatured(), p.getStartDate(), p.getEndDate(), technologies, blocks,
                p.getMetrics().stream().findFirst().map(ProjectMapper::toMetric).orElse(null));
    }

    static ProjectDetail toDetail(Project p) {
        List<TechnologyDto> technologies = p.getTechnologies().stream()
                .sorted(Comparator.comparing(Technology::getCategory).thenComparing(Technology::getName))
                .map(t -> new TechnologyDto(t.getName(), t.getCategory()))
                .toList();
        List<CompetenceEvidence> competences = p.getCompetences().stream()
                .map(pc -> new CompetenceEvidence(
                        pc.getCompetence().getCode(),
                        pc.getCompetence().getLabel(),
                        pc.getCompetence().getBlock().getCode(),
                        pc.getEvidence()))
                .sorted(Comparator.comparing(CompetenceEvidence::code))
                .toList();
        return new ProjectDetail(p.getSlug(), p.getTitle(), p.getTagline(), p.getDescription(),
                p.getContext(), p.getStartDate(), p.getEndDate(), p.getRepositoryUrl(), p.getDemoUrl(),
                List.copyOf(p.getHighlights()), technologies, competences,
                p.getChallenge(), p.getRole(),
                p.getMetrics().stream().map(ProjectMapper::toMetric).toList(),
                p.getSteps().stream().map(s -> new Step(s.title(), s.detail())).toList());
    }

    private static Metric toMetric(ProjectMetric m) {
        return new Metric(m.value(), m.label());
    }
}