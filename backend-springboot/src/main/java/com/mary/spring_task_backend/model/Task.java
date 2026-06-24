package com.mary.spring_task_backend.model;

/*
 * This class represents a single Task object in the system.
 *
 * Think of it like a blueprint:
 * Every task stored in your backend will follow this structure.
 */
public class Task {

    // Unique identifier for each task
    private String id;

    // Which user this task belongs to
    private String userId;

    // Task title (short name)
    private String title;

    // Detailed description of the task
    private String description;

    // Current state of the task (Pending / Completed)
    private String status;

    /*
     * Default constructor
     * Required by Spring + Jackson (for JSON conversion)
     */
    public Task() {}

    /*
     * Parameterized constructor
     * Used when creating new Task objects manually in service layer
     */
    public Task(String id, String userId, String title,
                String description, String status) {
        this.id = id;
        this.userId = userId;
        this.title = title;
        this.description = description;
        this.status = status;
    }

    // =====================================================
    // GETTERS AND SETTERS
    // =====================================================

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
