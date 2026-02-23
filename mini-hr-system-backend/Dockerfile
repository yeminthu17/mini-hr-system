# Use OpenJDK 17
FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy your JAR (make sure name matches your target)
COPY target/mini-hr-system-backend-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENTRYPOINT ["sh", "-c", "java -jar app.jar --server.port=${PORT}"]