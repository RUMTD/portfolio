package dev.portfolio.api.project;

import dev.portfolio.api.common.ResourceNotFoundException;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.when;

/**
 * Test UNITAIRE : aucun Spring, aucune base. Le repository est simulé (mock) par Mockito.
 * Ultra-rapide, il vérifie seulement la logique du service.
 * Structure Given / When / Then pour la lisibilité.
 */
@ExtendWith(MockitoExtension.class)
class ProjectServiceTest {

    @Mock
    private ProjectRepository projectRepository;

    @InjectMocks
    private ProjectService projectService;

    @Test
    void findBySlug_unknownSlug_throwsNotFound() {
        // Given
        when(projectRepository.findBySlug("inconnu")).thenReturn(Optional.empty());

        // When / Then
        assertThatThrownBy(() -> projectService.findBySlug("inconnu"))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessageContaining("inconnu");
    }

    @Test
    void findAll_withoutFilter_returnsEmptyListWhenNoProject() {
        when(projectRepository.findAllByOrderByFeaturedDescDisplayOrderAsc()).thenReturn(List.of());

        assertThat(projectService.findAll(null, null)).isEmpty();
    }
}
