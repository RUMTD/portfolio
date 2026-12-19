package dev.portfolio.api.project;

import dev.portfolio.api.common.ResourceNotFoundException;
import dev.portfolio.api.project.dto.ProjectDtos.ProjectSummary;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Test de la couche WEB uniquement : Spring démarre le contrôleur, la sérialisation JSON
 * et le GlobalExceptionHandler, mais PAS la base. Le service est remplacé par un mock.
 * On vérifie le contrat HTTP : URL, code de statut, forme du JSON.
 */
@WebMvcTest(ProjectController.class)
class ProjectControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ProjectService projectService;

    @Test
    void getProjects_returnsJsonList() throws Exception {
        when(projectService.findAll(null, null)).thenReturn(List.of(
                new ProjectSummary("ecomove-platform", "EcoMove", "Covoiturage", ProjectContext.ACADEMIQUE,
                        true, null, LocalDate.of(2026, 3, 8), List.of("Java"), List.of("BC03"), null)));

        mockMvc.perform(get("/api/v1/projects"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("ecomove-platform"))
                .andExpect(jsonPath("$[0].endDate").value("2026-03-08"))
                .andExpect(jsonPath("$[0].blocks[0]").value("BC03"));
    }

    @Test
    void getProject_unknownSlug_returns404ProblemDetail() throws Exception {
        when(projectService.findBySlug("inconnu"))
                .thenThrow(new ResourceNotFoundException("Projet introuvable : inconnu"));

        mockMvc.perform(get("/api/v1/projects/inconnu"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.detail").value("Projet introuvable : inconnu"));
    }
}
