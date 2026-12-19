package dev.portfolio.api.project;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

/**
 * Une étape du schéma "Comment ça marche" d'un projet, ex : "Checkov" + "analyse de sécurité du code Terraform".
 * Les étapes sont ordonnées (sort_order) et dessinées par le front comme un flux.
 */
@Embeddable
public record ProjectStep(
        @Column(nullable = false, length = 80) String title,
        @Column(length = 300) String detail
) {
}