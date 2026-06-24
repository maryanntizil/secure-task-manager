# ===============================
# Build stage
# ===============================
FROM maven:3.9.6-eclipse-temurin-17 AS build

WORKDIR /app

# Copy pom and download dependencies first (layer caching)
COPY pom.xml .
RUN mvn dependency:go-offline

# Copy source code
COPY src ./src

# Build jar (skip tests for speed)
RUN mvn clean package -DskipTests


# ===============================
# Runtime stage
# ===============================
FROM eclipse-temurin:17-jdk

WORKDIR /app

# Copy jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Create data directory (for tasks.json)
RUN mkdir -p /app/data

# Expose Spring Boot port
EXPOSE 3001

# Run application
ENTRYPOINT ["java", "-jar", "app.jar"]
