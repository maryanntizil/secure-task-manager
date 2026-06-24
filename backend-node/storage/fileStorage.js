const fs = require("fs");
const path = require("path");

// central file location
const FILE_PATH = path.join(__dirname, "../tasks.json");

// READ all tasks from file
function readTasks() {
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");
    return JSON.parse(data || "[]");
  } catch (err) {
    return [];
  }
}

// WRITE tasks back to file
function writeTasks(tasks) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
}

module.exports = {
  readTasks,
  writeTasks,
};
