const express = require("express");
const {
  createTask,
  getTasks,
  getStats,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.route("/").post(createTask).get(getTasks);

// "/stats" must come BEFORE "/:id", or Express will treat "stats" as an id
router.get("/stats", getStats);

router.route("/:id").get(getTaskById).patch(updateTask).delete(deleteTask);

module.exports = router;
