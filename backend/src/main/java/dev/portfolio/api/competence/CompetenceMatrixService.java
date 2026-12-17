package dev.portfolio.api.competence;

import dev.portfolio.api.project.ProjectCompetence;
import dev.portfolio.api.project.ProjectCompetenceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * Construit la "matrice de compétences" : pour chaque bloc RNCP, chaque compétence
 * et les projets qui la prouvent. C'est la page qui parle au jury ET aux recruteurs.
 */
@Service
@Transactional(readOnly = true)
public class CompetenceMatrixService {

    private final CompetenceBlockRepository blockRepository;
    private final ProjectCompetenceRepository projectCompetenceRepository;

    public CompetenceMatrixService(CompetenceBlockRepository blockRepository,
                                   ProjectCompetenceRepository projectCompetenceRepository) {
        this.blockRepository = blockRepository;
        this.projectCompetenceRepository = projectCompetenceRepository;
    }

    public List<CompetenceBlockDto> getMatrix() {
        // 1 requête : toutes les associations projet <-> compétence, regroupées par code de compétence.
        Map<String, List<ProjectRef>> projectsByCompetence = projectCompetenceRepository
                .findAllWithProjectAndCompetence().stream()
                .collect(Collectors.groupingBy(
                        pc -> pc.getCompetence().getCode(),
                        Collectors.mapping(this::toRef, Collectors.toList())));

        return blockRepository.findAllByOrderByCodeAsc().stream()
                .map(block -> new CompetenceBlockDto(
                        block.getCode(),
                        block.getTitle(),
                        block.getDescription(),
                        block.getCompetences().stream()
                                .map(c -> new CompetenceCoverage(
                                        c.getCode(),
                                        c.getLabel(),
                                        projectsByCompetence.getOrDefault(c.getCode(), List.of()).stream()
                                                .sorted(Comparator.comparing(ProjectRef::title))
                                                .toList()))
                                .toList()))
                .toList();
    }

    private ProjectRef toRef(ProjectCompetence pc) {
        return new ProjectRef(pc.getProject().getSlug(), pc.getProject().getTitle());
    }

    public record CompetenceBlockDto(String code, String title, String description,
                                     List<CompetenceCoverage> competences) {
    }

    public record CompetenceCoverage(String code, String label, List<ProjectRef> projects) {
    }

    public record ProjectRef(String slug, String title) {
    }
}
