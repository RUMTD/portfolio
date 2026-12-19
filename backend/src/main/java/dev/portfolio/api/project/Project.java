package dev.portfolio.api.project;

import dev.portfolio.api.technology.Technology;
import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "project")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Identifiant lisible utilisé dans l'URL : /projets/ecomove-platform */
    @Column(nullable = false, unique = true, length = 80)
    private String slug;

    @Column(nullable = false, length = 120)
    private String title;

    /** Une phrase d'accroche affichée sur la carte du projet. */
    @Column(nullable = false, length = 255)
    private String tagline;

    @Column(nullable = false, length = 4000)
    private String description;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(nullable = false, length = 20)
    private ProjectContext context;

    private LocalDate startDate;
    private LocalDate endDate;

    private String repositoryUrl;
    private String demoUrl;

    private boolean featured;

    @Column(nullable = false)
    private int displayOrder;

    // Relation N-N simple : une table de jointure sans autre information.
    @ManyToMany
    @JoinTable(name = "project_technology",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "technology_id"))
    private Set<Technology> technologies = new HashSet<>();

    // Relation N-N "enrichie" : on veut stocker la PREUVE de chaque compétence,
    // donc la jointure devient une vraie entité (ProjectCompetence).
    @OneToMany(mappedBy = "project")
    private Set<ProjectCompetence> competences = new HashSet<>();

    // Liste ordonnée de chaînes, stockée dans sa propre table.
    @ElementCollection
    @CollectionTable(name = "project_highlight", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "sort_order")
    @Column(name = "content", nullable = false, length = 500)
    private List<String> highlights = new ArrayList<>();
    // --- Étude de cas ---

    /** Le problème à résoudre, en une ou deux phrases. */
    @Column(length = 1000)
    private String challenge;

    /** Ce que j'ai fait personnellement (seul, en équipe, quelle partie). */
    @Column(length = 300)
    private String role;

    /** Chiffres clés affichés en bandeau. */
    @ElementCollection
    @CollectionTable(name = "project_metric", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "sort_order")
    private List<ProjectMetric> metrics = new ArrayList<>();

    /** Étapes du schéma "Comment ça marche". */
    @ElementCollection
    @CollectionTable(name = "project_step", joinColumns = @JoinColumn(name = "project_id"))
    @OrderColumn(name = "sort_order")
    private List<ProjectStep> steps = new ArrayList<>();

    protected Project() {
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitle() { return title; }
    public String getTagline() { return tagline; }
    public String getDescription() { return description; }
    public ProjectContext getContext() { return context; }
    public LocalDate getStartDate() { return startDate; }
    public LocalDate getEndDate() { return endDate; }
    public String getRepositoryUrl() { return repositoryUrl; }
    public String getDemoUrl() { return demoUrl; }
    public boolean isFeatured() { return featured; }
    public int getDisplayOrder() { return displayOrder; }
    public Set<Technology> getTechnologies() { return technologies; }
    public Set<ProjectCompetence> getCompetences() { return competences; }
    public List<String> getHighlights() { return highlights; }
    public String getChallenge() { return challenge; }
    public String getRole() { return role; }
    public List<ProjectMetric> getMetrics() { return metrics; }
    public List<ProjectStep> getSteps() { return steps; }
}
