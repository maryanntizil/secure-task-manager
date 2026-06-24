const express = require("express");
const router = express.Router();
console.log("taskRoutes loaded");
const taskService = require("../services/taskService");

/*
========================================================
IDENTITY EXTRACTION (from OAuth2 Proxy headers)
========================================================
Injected by Nginx + OAuth2 Proxy:
- X-User
- X-Username
- X-Email
- X-Given-Name
- X-Family-Name
========================================================
*/
function getIdentity(req) {
  return {
    userId: req.headers["x-user"],
    username: req.headers["x-username"],
    email: req.headers["x-email"],
    givenName: req.headers["x-given-name"],
    familyName: req.headers["x-family-name"],
  };
}

/*
========================================================
AUTH MIDDLEWARE
========================================================
Reject request if no authenticated user exists
========================================================
*/
function requireAuth(req, res, next) {
  const identity = getIdentity(req);

  if (!identity.userId) {
    return res.status(401).json({ error: "Unauthorized: Missing X-User header" });
  }

  req.identity = identity;
  next();
}

/*
========================================================
GET /api/me
Frontend avatar + username source
========================================================
*/
router.get("/me", requireAuth, (req, res) => {
  const { userId, username, email, givenName, familyName } = req.identity;

  res.json({
    userId,
    username,
    email,
    givenName,
    familyName,
    initials: username ? username.charAt(0).toUpperCase() : "U",
  });
});

/*
========================================================
GET /api/tasks
========================================================
*/
router.get("/tasks", requireAuth, (req, res) => {
  const { userId } = req.identity;

  const tasks = taskService.getTasksByUser(userId);
  res.json(tasks);
});

/*
========================================================
POST /api/tasks
========================================================
*/
router.post("/tasks", requireAuth, (req, res) => {
  const { userId } = req.identity;
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  const task = taskService.createTask(userId, title, description);
  res.status(201).json(task);
});

/*
========================================================
PATCH /api/tasks/:id
========================================================
*/
router.patch("/tasks/:id", requireAuth, (req, res) => {
  const { userId } = req.identity;
  const taskId = req.params.id;
  const { status } = req.body;

  const allowed = ["Pending", "In Progress", "Completed"];

  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }

  const updated = taskService.updateTaskStatus(userId, taskId, status);

  if (!updated) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(updated);
});

/*
========================================================
DELETE /api/tasks/:id
========================================================
*/
router.delete("/tasks/:id", requireAuth, (req, res) => {
  const { userId } = req.identity;
  const taskId = req.params.id;

  const deleted = taskService.deleteTask(userId, taskId);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(deleted);
});

module.exports = router;
