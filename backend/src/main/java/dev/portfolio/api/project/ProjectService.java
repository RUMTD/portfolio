package dev.portfolio.api.project;

import dev.portfolio.api.common.ResourceNotFoundException;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectDetail;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectSummary;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * La couche service porte la logique métier. Le contrôleur ne parle qu'au service,
 * le service parle au repository. Chaque couche a UNE responsabilité.
 *
 * @Transactional(readOnly = true) : toute la méthode s'exécute dans une transaction,
 * donc les collections LAZY peuvent être chargées pendant la conversion en DTO.
 */
@Service
@Transactional(readOnly = true)
public class ProjectService {

    private final ProjectRepository projectRepository;

    // Injection par constructeur : pas de @Autowired nécessaire, champ final, facile à tester.
    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    /**
     * @param technology filtre optionnel sur le nom d'une techno (insensible à la casse)
     * @param block      filtre optionnel sur un code de bloc RNCP (ex : BC03)
     */
    public List<ProjectSummary> findAll(String technology, String block) {
        return projectRepository.findAllByOrderByFeaturedDescDisplayOrderAsc().stream()
                .map(ProjectMapper::toSummary)
                .filter(p -> technology == null || p.technologies().stream().anyMatch(technology::equalsIgnoreCase))
                .filter(p -> block == null || p.blocks().stream().anyMatch(block::equalsIgnoreCase))
                .toList();
    }

    public ProjectDetail findBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .map(ProjectMapper::toDetail)
                .orElseThrow(() -> new ResourceNotFoundException("Projet introuvable : " + slug));
    }
}
