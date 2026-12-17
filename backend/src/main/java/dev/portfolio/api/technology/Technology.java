package dev.portfolio.api.technology;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "technology")
public class Technology {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String name;

    // STRING : on stocke "BACKEND" et pas 0, 1, 2... (sinon réordonner l'enum casse les données).
    // JdbcTypeCode : on dit à Hibernate que la colonne est un VARCHAR (et pas un type ENUM natif).
    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @Column(nullable = false, length = 20)
    private TechnologyCategory category;

    protected Technology() {
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public TechnologyCategory getCategory() { return category; }
}
