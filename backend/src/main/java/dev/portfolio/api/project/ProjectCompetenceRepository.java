package dev.portfolio.api.project;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProjectCompetenceRepository extends JpaRepository<ProjectCompetence, Long> {

    /**
     * "join fetch" charge le projet dans la MÊME requête SQL :
     * on évite une requête supplémentaire par ligne (le fameux problème N+1).
     */
    @Query("select pc from ProjectCompetence pc join fetch pc.project join fetch pc.competence")
    List<ProjectCompetence> findAllWithProjectAndCompetence();
}
