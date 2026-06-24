package com.mary.spring_task_backend.controller;

import com.mary.spring_task_backend.model.CreateTaskRequest;
import com.mary.spring_task_backend.model.Task;
import com.mary.spring_task_backend.model.TaskStatusRequest;
import com.mary.spring_task_backend.service.TaskService;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/*
========================================================
BASE API CONTROLLER
========================================================
All endpoints exposed under /api to match Node.js version
========================================================
*/
@RestController
@RequestMapping("/api")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    /*
    ========================================================
    GET /api/me
    Identity endpoint for frontend (avatar + username)
    ========================================================
    */
    @GetMapping("/me")
    public Map<String, Object> getMe(
            @RequestHeader("X-User") String userId,
            @RequestHeader(value = "X-Username", required = false) String username,
            @RequestHeader(value = "X-Email", required = false) String email,
            @RequestHeader(value = "X-Given-Name", required = false) String givenName,
            @RequestHeader(value = "X-Family-Name", required = false) String familyName
    ) {

        Map<String, Object> response = new HashMap<>();

        response.put("userId", userId);
        response.put("username", username);
        response.put("email", email);
        response.put("givenName", givenName);
        response.put("familyName", familyName);

        response.put(
                "initials",
                (username != null && !username.isEmpty())
                        ? username.substring(0, 1).toUpperCase()
                        : "U"
        );

        return response;
    }

    /*
    ========================================================
    GET /api/tasks
    ========================================================
    */
    @GetMapping("/tasks")
    public List<Task> getTasks(
            @RequestHeader("X-User") String userId
    ) {
        return taskService.getTasksByUser(userId);
    }

    /*
    ========================================================
    POST /api/tasks
    ========================================================
    */
    @PostMapping("/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(
            @RequestBody CreateTaskRequest request,
            @RequestHeader("X-User") String userId
    ) {
        return taskService.createTask(
                userId,
                request.getTitle(),
                request.getDescription()
        );
    }

    /*
    ========================================================
    PATCH /api/tasks/{id}
    ========================================================
    */
    @PatchMapping("/tasks/{id}")
    public Task updateTaskStatus(
            @PathVariable String id,
            @RequestBody TaskStatusRequest request,
            @RequestHeader("X-User") String userId
    ) {
        return taskService.updateTaskStatus(
                userId,
                id,
                request.getStatus()
        );
    }

    /*
    ========================================================
    DELETE /api/tasks/{id}
    ========================================================
    */
    @DeleteMapping("/tasks/{id}")
    public Task deleteTask(
            @PathVariable String id,
            @RequestHeader("X-User") String userId
    ) {
        return taskService.deleteTask(userId, id);
    }
}
