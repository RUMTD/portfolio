package dev.portfolio.api.project;

import dev.portfolio.api.competence.Competence;
import jakarta.persistence.*;

/**
 * "Ce projet démontre cette compétence, et voici la preuve."
 * C'est le cœur de la logique RNCP : chaque compétence revendiquée doit être justifiée.
 */
@Entity
@Table(name = "project_competence",
        uniqueConstraints = @UniqueConstraint(columnNames = {"project_id", "competence_id"}))
public class ProjectCompetence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "project_id")
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "competence_id")
    private Competence competence;

    /** Ce qui, concrètement, dans le projet prouve la compétence. */
    @Column(nullable = false, length = 1000)
    private String evidence;

    protected ProjectCompetence() {
    }

    public Long getId() { return id; }
    public Project getProject() { return project; }
    public Competence getCompetence() { return competence; }
    public String getEvidence() { return evidence; }
}
