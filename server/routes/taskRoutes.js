const express = require("express");
const router = express.Router();
const { getTasks, createTask, getTaskById, updateTask, deleteTask } = require("../controllers/taskController");
const authenticateToken = require("../middleware/authMiddleware")

router.get("/",authenticateToken, getTasks);
router.post("/", createTask);
router.get("/:id", getTaskById);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;