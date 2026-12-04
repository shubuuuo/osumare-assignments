const express = require("express");
const tasks = require("./data.json");

const app = express();
const PORT = 8000;
let cnt = tasks.length + 1;

// Middleware
app.use(express.json());

// REST API
app.get("/tasks", (req, res) => {
  return res.json(tasks);
});

app
  .route("/tasks/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((task) => task.task_id === id);
    if (task === null || task === undefined) {
      return res.status(404).json({ error: "Task not found" });
    }
    return res.json(task);
  })
  .put((req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((task) => task.task_id === id);
    if (task === null || task === undefined) {
      return res.status(404).json({ error: "Task not found" });
    }
    const { title, description, task_id, ...updates } = req.body || {};
    if (
      typeof title !== "string" ||
      title.trim().length === 0 ||
      typeof description !== "string" ||
      description.trim().length === 0
    ) {
      return res.status(400).json({
        error: "Both title and description are required",
      });
    }

    Object.assign(task, { title, description, ...updates });

    return res.json(task);
  })
  .delete((req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((task) => task.task_id === id);
    if (index < 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    const task = tasks.splice(index, 1);
    return res.json(task);
  });

app.post("/tasks", (req, res) => {
  const { title, description, task_id, ...newTaskData } = req.body || {};
  if (
    typeof title !== "string" ||
    title.trim().length === 0 ||
    typeof description !== "string" ||
    description.trim().length === 0
  ) {
    return res.status(400).json({
      error: "Both title and description are required",
    });
  }
  cnt++;
  const createdTask = {
    title,
    description,
    ...newTaskData,
    task_id: cnt,
  };
  tasks.push(createdTask);

  return res.status(201).json({
    message: "Task created successfully",
    task: createdTask,
  });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.status || 500;
  const errorMessage = err.message || "Internal Server Error";

  res.status(statusCode).json({
    error: errorMessage,
  });
});

app.listen(PORT, () => console.log(`Server Running on Port ${PORT}`));
