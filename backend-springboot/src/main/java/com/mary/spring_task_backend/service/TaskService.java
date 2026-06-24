package com.mary.spring_task_backend.service;

import com.mary.spring_task_backend.model.Task;
import com.mary.spring_task_backend.storage.TaskStorage;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/*
 * Service layer = contains business logic
 *
 * Controller just receives requests
 * Service actually processes data
 */
@Service
public class TaskService {

    // Storage layer (acts like a database/file handler)
    private final TaskStorage storage;

    /*
     * Dependency Injection
     * Spring automatically provides TaskStorage object
     */
    public TaskService(TaskStorage storage) {
        this.storage = storage;
    }

    // =====================================================
    // 1. GET TASKS BY USER
    // =====================================================
    public List<Task> getTasksByUser(String userId) {

        // Read all tasks from storage (file / DB)
        List<Task> tasks = storage.readTasks();

        // Filter only tasks belonging to this user
        return tasks.stream()
                .filter(task ->
                        String.valueOf(task.getUserId())
                                .equals(String.valueOf(userId))
                )
                .collect(Collectors.toList());
    }

    // =====================================================
    // 2. CREATE TASK
    // =====================================================
    public Task createTask(String userId, String title, String description) {

        List<Task> tasks = storage.readTasks();

        // Create new task object
        Task newTask = new Task(
                String.valueOf(System.currentTimeMillis()), // simple unique ID
                String.valueOf(userId),
                title,
                description,
                "Pending"
        );

        // Add to list and save
        tasks.add(newTask);
        storage.writeTasks(tasks);

        return newTask;
    }

    // =====================================================
    // 3. UPDATE TASK STATUS
    // =====================================================
    public Task updateTaskStatus(String userId, String taskId, String status) {

        List<Task> tasks = storage.readTasks();

        for (Task task : tasks) {

            // Match both taskId and userId (security check)
            if (String.valueOf(task.getId()).equals(String.valueOf(taskId))
                    && String.valueOf(task.getUserId()).equals(String.valueOf(userId))) {

                // Update status
                task.setStatus(status);

                // Save back to storage
                storage.writeTasks(tasks);

                return task;
            }
        }

        // If not found
        return null;
    }

    // =====================================================
    // 4. DELETE TASK
    // =====================================================
    public Task deleteTask(String userId, String taskId) {

        List<Task> tasks = storage.readTasks();

        for (int i = 0; i < tasks.size(); i++) {

            Task task = tasks.get(i);

            // Match task + user ownership
            if (String.valueOf(task.getId()).equals(String.valueOf(taskId))
                    && String.valueOf(task.getUserId()).equals(String.valueOf(userId))) {

                // Remove task
                tasks.remove(i);

                // Save updated list
                storage.writeTasks(tasks);

                return task;
            }
        }

        return null;
    }
}
