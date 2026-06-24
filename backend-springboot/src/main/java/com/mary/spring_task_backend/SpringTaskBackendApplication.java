package com.mary.spring_task_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/*
 * This is the main entry point of the Spring Boot application.
 * When this class runs, the entire backend system starts.
 */
@SpringBootApplication
public class SpringTaskBackendApplication {

    /*
     * Main method — execution of any Java program starts here.
     */
    public static void main(String[] args) {

        /*
         * This line starts the Spring Boot application.
         *
         * Behind the scenes, Spring Boot does the following:
         *
         * 1. Starts an embedded web server (like Tomcat)
         * 2. Scans the project for components (Controller, Service, etc.)
         * 3. Automatically creates and manages objects (Dependency Injection)
         * 4. Sets up everything needed to run REST APIs
         *
         * In simple terms:
         * → This turns your Java project into a running web backend.
         */
        SpringApplication.run(SpringTaskBackendApplication.class, args);
    }
}
