package dev.portfolio.api.competence;

import jakarta.persistence.*;

/**
 * Une compétence précise d'un bloc (ex : BC03-C1 "Concevoir des pipelines CI/CD").
 */
@Entity
@Table(name = "competence")
public class Competence {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 10)
    private String code;

    @Column(nullable = false, length = 500)
    private String label;

    // LAZY : le bloc n'est chargé que si on en a besoin.
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "block_id")
    private CompetenceBlock block;

    protected Competence() {
    }

    public Long getId() { return id; }
    public String getCode() { return code; }
    public String getLabel() { return label; }
    public CompetenceBlock getBlock() { return block; }
}
