const storage = require("../storage/fileStorage");

// ===============================
// GET tasks for user
// ===============================
function getTasksByUser(userId) {
  const tasks = storage.readTasks();
  return tasks.filter(t => String(t.userId) === String(userId));
}


// ===============================
// CREATE task
// ===============================
function createTask(userId, title, description) {
  const tasks = storage.readTasks();

  const newTask = {
    id: String(Date.now()),      // always string for consistency
    userId: String(userId),
    title,
    description,
    status: "Pending",
  };

  tasks.push(newTask);
  storage.writeTasks(tasks);

  return newTask;
}


// ===============================
// UPDATE STATUS
// ===============================
function updateTaskStatus(userId, taskId, status) {
  const tasks = storage.readTasks();

  const index = tasks.findIndex(t =>
    String(t.id) === String(taskId) &&
    String(t.userId) === String(userId)
  );

  if (index === -1) return null;

  tasks[index].status = status;

  storage.writeTasks(tasks);

  return tasks[index];
}


// ===============================
// DELETE TASK
// ===============================
function deleteTask(userId, taskId) {
  const tasks = storage.readTasks();

  const index = tasks.findIndex(t =>
    String(t.id) === String(taskId) &&
    String(t.userId) === String(userId)
  );

  if (index === -1) return null;

  const deletedTask = tasks[index];
	
  tasks.splice(index,1);

  storage.writeTasks(tasks);

  return deletedTask;
}

module.exports = {
  getTasksByUser,
  createTask,
  updateTaskStatus,
  deleteTask,
};
