package com.mary.spring_task_backend.model;

/*
 * This class represents the request body
 * used when updating ONLY the status of a task.
 *
 * It is NOT the full Task object.
 * It only carries the "status" field from the client.
 */
public class TaskStatusRequest {

    // New status value sent from frontend / Postman
    private String status;

    /*
     * Default constructor
     * Required for Spring JSON mapping
     */
    public TaskStatusRequest() {}

    // Getter for status
    public String getStatus() {
        return status;
    }

    // Setter for status
    public void setStatus(String status) {
        this.status = status;
    }
}
