const mongoose = require("mongoose");
const Task = require("../models/taskModel");

const STATUSES = ["Pending", "In Progress", "Completed"];
const PRIORITIES = ["Low", "Medium", "High"];

// Wrapper so async errors go to the error middleware (server never crashes)
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Create an error with a status code
const httpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

// Check the :id in the URL
const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw httpError(400, "Invalid task ID");
};

// Pick only the fields a user is allowed to send
const pickTaskFields = (body) => {
  const allowed = ["title", "description", "status", "priority", "dueDate"];
  return allowed.reduce((data, key) => {
    if (body[key] !== undefined) data[key] = body[key];
    return data;
  }, {});
};

// Escape special characters so search text is safe in a regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(pickTaskFields(req.body));
  res.status(201).json({ success: true, message: "Task created successfully", data: task });
});

// GET /api/tasks?status=&priority=&search=&sort=
const getTasks = asyncHandler(async (req, res) => {
  const { status, priority, search, sort } = req.query;
  const filter = {};

  if (status) {
    if (!STATUSES.includes(status)) throw httpError(400, "Status must be Pending, In Progress or Completed");
    filter.status = status;
  }
  if (priority) {
    if (!PRIORITIES.includes(priority)) throw httpError(400, "Priority must be Low, Medium or High");
    filter.priority = priority;
  }
  if (search) {
    filter.title = { $regex: escapeRegex(search), $options: "i" };
  }

  // sort=latest (default), oldest, dueDate
  let sortBy = { createdAt: -1 };
  if (sort === "oldest") sortBy = { createdAt: 1 };
  if (sort === "dueDate") sortBy = { dueDate: 1 };

  const tasks = await Task.find(filter).sort(sortBy);
  res.status(200).json({
    success: true,
    message: "Tasks fetched successfully",
    count: tasks.length,
    data: tasks,
  });
});

// GET /api/tasks/stats
const getStats = asyncHandler(async (req, res) => {
  const [total, pending, inProgress, completed] = await Promise.all([
    Task.countDocuments(),
    Task.countDocuments({ status: "Pending" }),
    Task.countDocuments({ status: "In Progress" }),
    Task.countDocuments({ status: "Completed" }),
  ]);
  res.status(200).json({
    success: true,
    message: "Task summary fetched successfully",
    data: { total, pending, inProgress, completed },
  });
});

// GET /api/tasks/:id
const getTaskById = asyncHandler(async (req, res) => {
  checkId(req.params.id);
  const task = await Task.findById(req.params.id);
  if (!task) throw httpError(404, "Task not found");
  res.status(200).json({ success: true, message: "Task fetched successfully", data: task });
});

// PATCH /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  checkId(req.params.id);
  const updates = pickTaskFields(req.body);
  if (Object.keys(updates).length === 0) {
    throw httpError(400, "Send at least one field to update");
  }
  const task = await Task.findByIdAndUpdate(req.params.id, updates, {
    new: true, // return the updated task
    runValidators: true, // check enum and required rules
  });
  if (!task) throw httpError(404, "Task not found");
  res.status(200).json({ success: true, message: "Task updated successfully", data: task });
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  checkId(req.params.id);
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw httpError(404, "Task not found");
  res.status(200).json({ success: true, message: "Task deleted successfully", data: task });
});

module.exports = { createTask, getTasks, getStats, getTaskById, updateTask, deleteTask };
