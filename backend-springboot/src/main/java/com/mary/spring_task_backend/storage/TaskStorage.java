package com.mary.spring_task_backend.storage;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mary.spring_task_backend.model.Task;
import org.springframework.stereotype.Component;

import java.io.File;
import java.util.ArrayList;
import java.util.List;

/*
 * Storage layer = handles reading/writing data to file
 *
 * In your case, this acts like a simple database (JSON file)
 */
@Component
public class TaskStorage {

    /*
     * ObjectMapper = Jackson library tool
     * Used to convert:
     * - Java objects ↔ JSON
     */
    private final ObjectMapper objectMapper = new ObjectMapper();

    /*
     * Path of your "database file"
     * Similar to: tasks.json in Node.js project
     */
    private final String FILE_PATH = "data/tasks.json";

    // =====================================================
    // READ DATA FROM FILE
    // =====================================================
    public List<Task> readTasks() {

        try {
            File file = new File(FILE_PATH);

            // If file doesn't exist yet, return empty list
            // (important for first run)
            if (!file.exists()) {
                return new ArrayList<>();
            }

            // Convert JSON file → List<Task>
            return objectMapper.readValue(
                    file,
                    new TypeReference<List<Task>>() {}
            );

        } catch (Exception e) {
            throw new RuntimeException("Failed to read tasks", e);
        }
    }

    // =====================================================
    // WRITE DATA TO FILE
    // =====================================================
    public void writeTasks(List<Task> tasks) {

        try {
            // Convert List<Task> → JSON and save into file
            objectMapper.writerWithDefaultPrettyPrinter()
                    .writeValue(
                            new File(FILE_PATH),
                            tasks
                    );

        } catch (Exception e) {
            throw new RuntimeException("Failed to write tasks", e);
        }
    }
}
