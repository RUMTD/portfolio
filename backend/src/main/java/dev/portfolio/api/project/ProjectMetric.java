package dev.portfolio.api.project;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/**
 * Un chiffre clé d'un projet, ex : "5" + "DataNodes HDFS".
 * @Embeddable : pas de table ni d'identifiant à lui, il vit dans la table project_metric de son projet.
 * Hibernate accepte un record comme @Embeddable : immuable, concis.
 */
@Embeddable
public record ProjectMetric(
        @Column(name = "metric_value", nullable = false, length = 20) String value,
        @Column(nullable = false, length = 120) String label
) {
}