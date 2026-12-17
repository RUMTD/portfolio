package dev.portfolio.api.project;

import dev.portfolio.api.project.dto.ProjectDtos.ProjectDetail;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectSummary;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Le contrôleur traduit HTTP <-> Java. Aucune logique métier ici.
 * Versionner l'URL (/api/v1) permet de faire évoluer l'API sans casser le front.
 */
@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    // GET /api/v1/projects?technology=Docker&block=BC03
    @GetMapping
    public List<ProjectSummary> findAll(@RequestParam(required = false) String technology,
                                        @RequestParam(required = false) String block) {
        return projectService.findAll(technology, block);
    }

    // GET /api/v1/projects/ecomove-platform
    @GetMapping("/{slug}")
    public ProjectDetail findBySlug(@PathVariable String slug) {
        return projectService.findBySlug(slug);
    }
}
