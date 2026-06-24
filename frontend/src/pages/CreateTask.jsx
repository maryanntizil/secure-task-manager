
// React hook used to store form values and loading state
import { useState } from "react";

// React Router hook used to navigate to another page
import { useNavigate } from "react-router-dom";

// Material UI components used to build the UI
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
} from "@mui/material";

function CreateTask() {
  // Stores the task title entered by the user
  const [title, setTitle] = useState("");

  // Stores the task description entered by the user
  const [description, setDescription] = useState("");

  // Tracks whether the task is currently being created
  // Used to disable the button and show loading text
  const [loading, setLoading] = useState(false);

  // React Router navigation function
  // Allows redirecting the user to another page
  const navigate = useNavigate();

  // Function that runs when the Create Task button is clicked
  const handleSubmit = async () => {
    // Prevent users from submitting empty fields
    if (!title.trim() || !description.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      // Show loading state
      setLoading(true);

      // Send task data to the backend API
      const response = await fetch("/api/tasks", {
        method: "POST",

        // Tell backend we're sending JSON
        headers: {
          "Content-Type": "application/json",
        },

        // Convert JavaScript object into JSON string
        body: JSON.stringify({
          title,
          description,
        }),
      });

      // If backend returns an error response
      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      // Clear the form after successful creation
      setTitle("");
      setDescription("");

      // Redirect user to Tasks page
      navigate("/tasks");
    } catch (error) {
      console.error("Error creating task:", error);

      alert("Failed to create task.");
    } finally {
      // Stop loading state whether request succeeds or fails
      setLoading(false);
    }
  };

  return (
    // Outer container
    // Centers the card horizontally on the page
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        paddingTop: 4,
      }}
    >
      {/* Main card containing the form */}
      <Card
        sx={{
          width: 600,
          maxWidth: "100%",
          borderRadius: 4,
          boxShadow: 6,
        }}
      >
        {/* Card content area */}
        <CardContent sx={{ p: 4 }}>
          {/* Page heading */}
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
          >
            Create Task
          </Typography>

          {/* Small description below heading */}
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Create a new task and track its progress.
          </Typography>

          {/* Task title input field */}
          <TextField
            label="Task Title"
            fullWidth
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Task description input field */}
          <TextField
            label="Task Description"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* Submit button */}
          <Button
            variant="contained"
            size="large"
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
            }}
            onClick={handleSubmit}
            disabled={loading}
          >
            {/* Change button text while request is running */}
            {loading ? "Creating..." : "Create Task"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default CreateTask;

