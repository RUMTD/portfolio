# Build multi-étapes : l'image finale ne contient que le JRE et le jar (pas Maven, pas les sources).

# --- Étape 1 : compilation ---
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
# On copie d'abord le pom seul : tant qu'il ne change pas, Docker réutilise le cache des dépendances.
COPY pom.xml .
RUN mvn -B -q dependency:go-offline
COPY src ./src
RUN mvn -B -q package -DskipTests

# --- Étape 2 : exécution ---
FROM eclipse-temurin:21-jre
WORKDIR /app
# Ne jamais faire tourner une application en root dans un conteneur.
RUN useradd --system --uid 1001 spring
USER spring
COPY --from=build /app/target/portfolio-api-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
