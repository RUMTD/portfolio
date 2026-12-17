package dev.portfolio.api.competence;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CompetenceBlockRepository extends JpaRepository<CompetenceBlock, Long> {

    List<CompetenceBlock> findAllByOrderByCodeAsc();
}
