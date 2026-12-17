package dev.portfolio.api.technology;

import dev.portfolio.api.project.dto.ProjectDtos.TechnologyDto;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/technologies")
public class TechnologyController {

    private final TechnologyRepository technologyRepository;

    public TechnologyController(TechnologyRepository technologyRepository) {
        this.technologyRepository = technologyRepository;
    }

    // Lecture simple sans logique métier : on s'autorise à appeler le repository directement.
    // Dès qu'une règle métier apparaît, on crée un TechnologyService.
    @GetMapping
    public List<TechnologyDto> findAll() {
        return technologyRepository.findAllByOrderByCategoryAscNameAsc().stream()
                .map(t -> new TechnologyDto(t.getName(), t.getCategory()))
                .toList();
    }
}
