const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

function validId(id) {
  return mongoose.isValidObjectId(id);
}

function validateTaskInput(body, partial = false) {
  const errors = [];
  const allowed = ["title", "description", "isCompleted", "dueDate"];
  const keys = Object.keys(body || {});

  if (!keys.length) errors.push("Request body must not be empty.");
  const unknown = keys.filter((key) => !allowed.includes(key));
  if (unknown.length) errors.push(`Unsupported field(s): ${unknown.join(", ")}.`);

  if (!partial && (typeof body.title !== "string" || !body.title.trim())) {
    errors.push("Title is required and must be a non-empty string.");
  }
  if (body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      errors.push("Title must be a non-empty string.");
    } else if (body.title.trim().length > 100) {
      errors.push("Title cannot exceed 100 characters.");
    }
  }
  if (body.description !== undefined && typeof body.description !== "string") {
    errors.push("Description must be a string.");
  }
  if (body.isCompleted !== undefined && typeof body.isCompleted !== "boolean") {
    errors.push("isCompleted must be a boolean.");
  }
  if (body.dueDate !== undefined && body.dueDate !== null &&
      (typeof body.dueDate !== "string" || Number.isNaN(Date.parse(body.dueDate)))) {
    errors.push("dueDate must be a valid date string or null.");
  }
  return errors;
}

function sendValidationErrors(res, errors) {
  return res.status(400).json({
    error: "Validation failed",
    messages: errors
  });
}

// CREATE: POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    const errors = validateTaskInput(req.body, false);
    if (errors.length) return sendValidationErrors(res, errors);

    const task = await Task.create(req.body);
    return res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});

// READ ALL: GET /api/tasks?completed=true|false
router.get("/", async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.completed !== undefined) {
      if (!["true", "false"].includes(req.query.completed)) {
        return res.status(400).json({
          error: "Validation failed",
          message: "completed must be either true or false."
        });
      }
      filter.isCompleted = req.query.completed === "true";
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// READ ONE: GET /api/tasks/:id
router.get("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID." });
    }
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found." });
    return res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// UPDATE: PATCH /api/tasks/:id (partial update)
router.patch("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID." });
    }
    const errors = validateTaskInput(req.body, true);
    if (errors.length) return sendValidationErrors(res, errors);

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ error: "Task not found." });
    return res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// DELETE: DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!validId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID." });
    }
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found." });
    return res.status(200).json({
      message: "Task deleted successfully.",
      deletedTaskId: task._id
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;