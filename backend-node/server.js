const express = require("express");

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());

// mount API routes
app.use("/tasks", taskRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
