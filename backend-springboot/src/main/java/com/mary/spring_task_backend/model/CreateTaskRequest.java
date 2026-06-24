package com.mary.spring_task_backend.model;

/*
 * This class represents the data required
 * when creating a new Task via API.
 *
 * It is NOT the actual Task object.
 * It is just the input structure from the client.
 */
public class CreateTaskRequest {

    // Task title sent from frontend / Postman
    private String title;

    // Task description sent from frontend / Postman
    private String description;

    /*
     * Default constructor
     * Required for Spring to map JSON → Java object
     */
    public CreateTaskRequest() {}

    // Getter and Setter for title
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    // Getter and Setter for description
    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
