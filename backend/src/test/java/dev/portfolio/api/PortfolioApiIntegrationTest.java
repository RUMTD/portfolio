package dev.portfolio.api;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.hasItems;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Test d'INTÉGRATION : toute l'application démarre, Flyway applique les migrations
 * sur H2, Hibernate valide le schéma. Si une entité ne correspond pas à une table,
 * ou si un script SQL est faux, ce test échoue.
 */
@SpringBootTest
@AutoConfigureMockMvc
class PortfolioApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void projects_areLoadedFromMigrations() throws Exception {
        mockMvc.perform(get("/api/v1/projects"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(4))))
                .andExpect(jsonPath("$[0].featured").value(true));
    }

    @Test
    void projects_canBeFilteredByBlock() throws Exception {
        mockMvc.perform(get("/api/v1/projects").param("block", "BC04"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("agricam-infra"))
                .andExpect(jsonPath("$[*].slug", hasItems("agricam-infra", "plateforme-big-data", "suivi-academique")));
    }

    @Test
    void projectDetail_containsEvidence() throws Exception {
        mockMvc.perform(get("/api/v1/projects/ecomove-platform"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.competences[0].evidence").isNotEmpty())
                .andExpect(jsonPath("$.highlights", hasSize(3)));
    }

    @Test
    void competenceMatrix_hasFiveBlocks() throws Exception {
        mockMvc.perform(get("/api/v1/competence-blocks"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].code").value("BC01"));
    }
    @Test
    void projectDetail_isACaseStudy() throws Exception {
        mockMvc.perform(get("/api/v1/projects/plateforme-big-data"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.challenge").exists())
                .andExpect(jsonPath("$.role").exists())
                .andExpect(jsonPath("$.metrics[0].value").value("5"))
                .andExpect(jsonPath("$.metrics[0].label").value("DataNodes HDFS"))
                .andExpect(jsonPath("$.steps", hasSize(4)))
                .andExpect(jsonPath("$.steps[1].title").value("Bronze"));
    }
}
