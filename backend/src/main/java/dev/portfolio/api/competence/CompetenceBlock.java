package dev.portfolio.api.competence;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Un bloc de compétences du référentiel RNCP (ex : BC03 "Piloter l'intégration
 * et le déploiement continu"). Un bloc contient plusieurs compétences.
 */
@Entity
@Table(name = "competence_block")
public class CompetenceBlock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 10)
    private String code;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    // mappedBy : c'est Competence.block qui "possède" la relation (clé étrangère block_id).
    @OneToMany(mappedBy = "block")
    @OrderBy("code ASC")
    private List<Competence> competences = new ArrayList<>();

    protected CompetenceBlock() {
        // requis par JPA
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getTitle() { return title; }
    public String getDescription() { return description; }
    public List<Competence> getCompetences() { return competences; }
}
