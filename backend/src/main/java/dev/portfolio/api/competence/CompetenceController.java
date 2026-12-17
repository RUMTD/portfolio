package dev.portfolio.api.competence;

import dev.portfolio.api.competence.CompetenceMatrixService.CompetenceBlockDto;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/competence-blocks")
public class CompetenceController {

    private final CompetenceMatrixService matrixService;

    public CompetenceController(CompetenceMatrixService matrixService) {
        this.matrixService = matrixService;
    }

    @GetMapping
    public List<CompetenceBlockDto> getMatrix() {
        return matrixService.getMatrix();
    }
}
