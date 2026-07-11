const tasks = require("../data/tasks");
function getTasks(req, res) {
  res.json(tasks);
}

function createTask(req, res) {
  const { title, dueDate, completed } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  const newTask = {
    id: Date.now(),
    title,
    dueDate,
    completed,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
}

function getTaskById() {
  const { id } = req.params;
  const task = tasks.find((task) => {
    return task.id === Number(id);
  });

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }
  res.status(200).json(task);
}

function updateTask(req, res) {
  const { id } = req.params;
  const { title, dueDate, completed } = req.body;
  const task = tasks.find((task) => {
    return task.id === Number(id);
  });

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  task.title = title
  task.dueDate = dueDate
  task.completed = completed
  
  res.status(200).json(task);
}

function deleteTask(req, res) {
  const {id} = req.params;

  const index = tasks.findIndex((task) => {
    return task.id === Number(id);
  });

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  tasks.splice(index, 1);

  res.status(200).json({
    message: "Task deleted successfully"
  })
}

module.exports = {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
};
