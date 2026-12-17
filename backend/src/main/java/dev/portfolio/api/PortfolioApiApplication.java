package dev.portfolio.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Point d'entrée. @SpringBootApplication active l'auto-configuration et le scan
 * des composants dans ce package et ses sous-packages (project, competence...).
 */
@SpringBootApplication
public class PortfolioApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(PortfolioApiApplication.class, args);
    }
}
