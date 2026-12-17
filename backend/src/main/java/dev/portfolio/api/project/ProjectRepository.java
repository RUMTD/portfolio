package dev.portfolio.api.project;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data génère l'implémentation à partir du NOM des méthodes.
 * findBySlug -> "select p from Project p where p.slug = ?1"
 */
public interface ProjectRepository extends JpaRepository<Project, Long> {

    Optional<Project> findBySlug(String slug);

    List<Project> findAllByOrderByFeaturedDescDisplayOrderAsc();
}
