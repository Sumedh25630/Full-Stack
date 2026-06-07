const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./Task");

const app = express();

// ── MIDDLEWARE ──────────────────────────────────
app.use(cors());
app.use(express.json());

// ── ROUTES ─────────────────────────────────────

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Todo API is running 🚀",
    routes: {
      "GET  /tasks": "Fetch all tasks",
      "POST /add":   "Add a new task",
      "PATCH /tasks/:id/toggle": "Toggle complete/incomplete",
      "DELETE /tasks/:id": "Delete a task",
    },
  });
});

// ── GET /tasks → Return all tasks (newest first)
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── POST /add → Add a new task
app.post("/add", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ message: "Task text is required" });
    }

    const task = new Task({ text: text.trim() });
    const saved = await task.save();

    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Validation error", error: err.message });
  }
});

// ── PATCH /tasks/:id/toggle → Mark complete / incomplete
app.patch("/tasks/:id/toggle", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── DELETE /tasks/:id → Delete a task
app.delete("/tasks/:id", async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ── START SERVER ────────────────────────────────
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI || MONGO_URI.includes("<username>")) {
  console.error("❌ ERROR: Please set your MONGO_URI in the .env file!");
  console.error("   Open .env and replace the placeholder with your MongoDB Atlas URI.");
  process.exit(1);
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Atlas connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
      console.log(`📋 GET  http://localhost:${PORT}/tasks`);
      console.log(`➕ POST http://localhost:${PORT}/add`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    console.error("   Check your MONGO_URI in .env and make sure your IP is whitelisted in Atlas.");
  });
