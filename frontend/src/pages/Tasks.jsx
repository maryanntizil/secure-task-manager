import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Stack,
  Chip,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

function Tasks() {
  // Stores all tasks fetched from the backend.
  // Keeping tasks in state allows React to automatically
  // update the UI whenever task data changes.
  const [tasks, setTasks] = useState([]);

  // Used to display loading feedback while waiting
  // for data from the backend API.
  const [loading, setLoading] = useState(true);

  // Stores the ID of the task currently being edited.
  // This ensures only one task can be edited at a time.
  const [editingTaskId, setEditingTaskId] = useState(null);

  // Temporarily stores the selected status before saving.
  // Changes are only sent to the backend when Save is clicked.
  const [editedStatus, setEditedStatus] = useState("");

  // Stores the ID of the task selected for deletion.
  // This allows the delete confirmation popup to know
  // which task should be removed.
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  // Controls whether the delete confirmation dialog is visible.
  // A confirmation step prevents accidental deletions.
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  // Stores the task selected for viewing details.
  // This is used by the Info dialog.
  const [selectedTask, setSelectedTask] = useState(null);

  // Controls whether the task details popup is visible.
  const [openInfoModal, setOpenInfoModal] = useState(false);

  // Fetches the latest tasks from the backend.
  // This function is reused after updates and deletions
  // so the UI always stays synchronized with backend data.
  const loadTasks = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/tasks");

      if (response.status === 401) {
    	console.log("Unauthorized..Redirecting to login..");
	window.location.reload();
    	return;
      }


      const data = await response.json();

      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  // Runs once when the page first loads.
  // This ensures users immediately see their latest tasks.
  useEffect(() => {
    loadTasks();
  }, []);

  // Places a task into edit mode.
  // The current status is loaded into the dropdown
  // so users can change it before saving.
  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditedStatus(task.status);
  };

  // Updates only the status field of a task.
  // PATCH is used because only one part of the task changes.
  const handleSave = async (id) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: editedStatus,
        }),
      });


      // Exit edit mode after successful update.
      setEditingTaskId(null);
      setEditedStatus("");

      // Reload tasks so the UI reflects backend data.
      loadTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // Deletes a task from the backend.
  // The task list is reloaded afterwards
  // to immediately reflect the change.
  const handleDelete = async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      });

      loadTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <Box>
      {/* Page heading */}
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        My Tasks
      </Typography>

      {/* Short description explaining the page purpose */}
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Manage and track all your tasks.
      </Typography>

      {/* Loading state shown while tasks are being fetched */}
      {loading && (
        <Typography>
          Loading tasks...
        </Typography>
      )}

      {/* Empty state shown when no tasks exist */}
      {!loading && tasks.length === 0 && (
        <Typography>
          No tasks found.
        </Typography>
      )}

      {/* Task table */}
      {!loading && tasks.length > 0 && (
        <Paper
          elevation={4}
          sx={{
            mt: 2,
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Title</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Status</strong>
                  </TableCell>

                  <TableCell>
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {tasks.map((task) => (
                  <TableRow key={task.id}>
                    {/* Task title */}
                    <TableCell>
                      {task.title}
                    </TableCell>

                    {/* Task status */}
                    <TableCell>
                      {editingTaskId === task.id ? (
                        <Select
                          value={editedStatus}
                          size="small"
                          onChange={(e) =>
                            setEditedStatus(e.target.value)
                          }
                        >
                          <MenuItem value="Pending">
                            Pending
                          </MenuItem>

                          <MenuItem value="In Progress">
                            In Progress
                          </MenuItem>

                          <MenuItem value="Completed">
                            Completed
                          </MenuItem>
                        </Select>
                      ) : (
                        <Chip
                          label={task.status}
                          color={
                            task.status === "Completed"
                              ? "success"
                              : task.status === "In Progress"
                              ? "warning"
                              : "default"
                          }
                          sx={{
                            fontWeight: 600,
                          }}
                        />
                      )}
                    </TableCell>

                    {/* Action buttons */}
                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={1}
                      >
                        {editingTaskId === task.id ? (
                          <>
                            <Button
                              variant="contained"
                              color="success"
                              onClick={() =>
                                handleSave(task.id)
                              }
                            >
                              Save
                            </Button>

                            <Button
                              variant="outlined"
                              onClick={() => {
                                setEditingTaskId(null);
                                setEditedStatus("");
                              }}
                            >
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button
                              variant="outlined"
                              onClick={() => {
                                setSelectedTask(task);
                                setOpenInfoModal(true);
                              }}
                            >
                              Info
                            </Button>

                            <Button
                              variant="contained"
                              onClick={() =>
                                handleEdit(task)
                              }
                            >
                              Edit
                            </Button>

                            <Button
                              variant="contained"
                              color="error"
                              onClick={() => {
                                setDeleteTaskId(task.id);
                                setOpenDeleteModal(true);
                              }}
                            >
                              Delete
                            </Button>
                          </>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}

      {/* Task Details Popup */}
      <Dialog
        open={openInfoModal}
        onClose={() => setOpenInfoModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            color: "#000",
          }}
        >
          Task Details
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="h6"
            sx={{
              color: "#000",
              mb: 2,
              mt: 1,
            }}
          >
            {selectedTask?.title}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#444",
              mb: 3,
            }}
          >
            {selectedTask?.description}
          </Typography>

          <Chip
            label={selectedTask?.status}
            color={
              selectedTask?.status === "Completed"
                ? "success"
                : selectedTask?.status === "In Progress"
                ? "warning"
                : "default"
            }
          />
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => setOpenInfoModal(false)}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Popup */}
      <Dialog
        open={openDeleteModal}
        onClose={() => setOpenDeleteModal(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            color: "#000",
          }}
        >
          Delete Task
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="body1"
            sx={{
              mt: 1,
              color: "#000",
            }}
          >
            Are you sure you want to delete this task?
          </Typography>

          <Typography
            variant="body2"
            sx={{
              mt: 1,
              color: "error.main",
              fontWeight: 600,
            }}
          >
            This action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            variant="outlined"
            onClick={() =>
              setOpenDeleteModal(false)
            }
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleDelete(deleteTaskId);
              setOpenDeleteModal(false);
              setDeleteTaskId(null);
            }}
          >
            Delete Task
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Tasks;
