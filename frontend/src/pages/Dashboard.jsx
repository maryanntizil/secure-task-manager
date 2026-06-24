import { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function Dashboard() {
  // Stores all tasks returned by the backend.
  // Dashboard statistics and filtering are
  // derived from this state.
  const [tasks, setTasks] = useState([]);

  // Tracks which dashboard category the user
  // is currently viewing.
  const [selectedFilter, setSelectedFilter] =
    useState("ALL");

  // Loads task data when the dashboard first opens.
  // This ensures the dashboard always reflects
  // the latest task information.
  useEffect(() => {
    loadTasks();
  }, []);

  // Retrieves tasks from the backend.
  // Because the frontend communicates only with
  // /api/tasks, this remains compatible with both
  // the Node.js backend and Spring Boot backend.
  const loadTasks = async () => {
    try {
      const response = await fetch("/api/tasks");
     if (response.status === 401) {
        console.log("Unauthorized..Redirecting to login..");
        window.location.reload();
        return;
      }

      const data = await response.json();

      setTasks(data);
    } catch (error) {
      console.error(
        "Failed to load tasks:",
        error
      );
    }
  };

  // Calculates dashboard statistics.
  // These values update automatically whenever
  // the task list changes.
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  
  const navigate = useNavigate();

// Stores the task selected from the dashboard list.
// This allows the details dialog to display
// information about the chosen task.
const [selectedTask, setSelectedTask] =
  useState(null);

// Controls visibility of the task details popup.
const [openTaskDialog, setOpenTaskDialog] =
  useState(false);

  // Defines the dashboard summary cards.
  // Keeping this configuration in one place
  // makes future dashboard expansion easier.
  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      filter: "ALL",
    },
    {
      title: "Pending",
      value: pendingTasks,
      filter: "Pending",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      filter: "In Progress",
    },
    {
      title: "Completed",
      value: completedTasks,
      filter: "Completed",
    },
  ];

  // Determines which tasks should be displayed
  // based on the currently selected dashboard card.
  const filteredTasks =
    selectedFilter === "ALL"
      ? tasks
      : tasks.filter(
          (task) =>
            task.status === selectedFilter
        );

  // Generates a user-friendly heading
  // above the filtered task list.
  const getSectionTitle = () => {
    switch (selectedFilter) {
      case "Pending":
        return "Pending Tasks";

      case "In Progress":
        return "In Progress Tasks";

      case "Completed":
        return "Completed Tasks";

      default:
        return "All Tasks";
    }
  };

  return (
  <Box
    sx={{
      maxWidth: "1200px",
      mx: "auto",
    }}
  >
    {/* Dashboard Header */}

    <Typography
      variant="h4"
      align="center"
      gutterBottom
    >
      Dashboard
    </Typography>

    <Typography
      variant="body1"
      align="center"
      color="text.secondary"
      sx={{ mb: 5 }}
    >
      Overview of your task management system.
    </Typography>

    {/* Statistics Cards */}

    {/* The dashboard cards provide a quick
        summary of task status and allow users
        to filter the task list below. */}

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 3,
        flexWrap: "wrap",
        mb: 6,
      }}
    >
      {stats.map((stat) => (
        <Paper
          key={stat.title}
          elevation={4}
          onClick={() =>
            setSelectedFilter(stat.filter)
          }
          sx={{
            width: 220,
            height: 140,

            borderRadius: 4,

            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",

            cursor: "pointer",

            transition: "0.2s",

            border:
              selectedFilter === stat.filter
                ? "2px solid #1976d2"
                : "2px solid transparent",

            "&:hover": {
              transform: "translateY(-4px)",
            },
          }}
        >
          <Typography
            variant="h6"
            color="text.secondary"
          >
            {stat.title}
          </Typography>

          <Typography
            variant="h3"
            fontWeight="bold"
          >
            {stat.value}
          </Typography>
        </Paper>
      ))}
    </Box>

    {/* Task List Section */}

    <Typography
      variant="h5"
      gutterBottom
      align="center"
      sx={{ mb: 3 }}
    >
      {getSectionTitle()} (
      {filteredTasks.length})
    </Typography>

    {/* A scrollable list keeps the dashboard
        compact while still providing visibility
        into task activity. */}

    <Paper
      elevation={3}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <List
        sx={{
          maxHeight: 450,
          overflowY: "auto",
        }}
      >
        {filteredTasks.map((task, index) => (
          <Box key={task.id}>
            <ListItemButton
              onClick={() => {
                setSelectedTask(task);
                setOpenTaskDialog(true);
              }}
            >
              <ListItemText
                primary={task.title}
                secondary={task.description}
              />

              <Chip
                label={task.status}
                color={
                  task.status === "Completed"
                    ? "success"
                    : task.status ===
                      "In Progress"
                    ? "warning"
                    : "default"
                }
              />
            </ListItemButton>

            {index <
              filteredTasks.length - 1 && (
              <Divider />
            )}
          </Box>
        ))}
      </List>
    </Paper>

    {/* Empty State */}

    {filteredTasks.length === 0 && (
      <Paper
        elevation={1}
        sx={{
          p: 4,
          mt: 3,
          textAlign: "center",
          borderRadius: 4,
        }}
      >
        <Typography color="text.secondary">
          No tasks found for this category.
        </Typography>
      </Paper>
    )}

    {/* Task Details Dialog */}

    <Dialog
      open={openTaskDialog}
      onClose={() =>
        setOpenTaskDialog(false)
      }
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle
        sx={{
          color: "#000",
          fontWeight: "bold",
        }}
      >
        Task Details
      </DialogTitle>

      <DialogContent>
        {selectedTask && (
          <>
            <Typography
              variant="h6"
              gutterBottom
            >
              {selectedTask.title}
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              {selectedTask.description}
            </Typography>

            <Chip
              label={selectedTask.status}
              color={
                selectedTask.status ===
                "Completed"
                  ? "success"
                  : selectedTask.status ===
                    "In Progress"
                  ? "warning"
                  : "default"
              }
            />
          </>
        )}
      </DialogContent>

      <DialogActions>
        <Button
          onClick={() =>
            setOpenTaskDialog(false)
          }
        >
          Close
        </Button>

        {/* Editing belongs on the Tasks page.
            The dashboard provides navigation
            rather than task management. */}

        <Button
          variant="contained"
          onClick={() => {
            setOpenTaskDialog(false);
            navigate("/tasks");
          }}
        >
          Go To Tasks
        </Button>
      </DialogActions>
    </Dialog>
  </Box>
);
}

export default Dashboard;
