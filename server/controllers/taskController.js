const connection = require("../config/db");

function getTasks(req, res) {
  connection.query("SELECT * FROM tasks",(err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Database error"
      });
    }

    res.json(result)
  });
}

function createTask(req, res) {
  const { title, dueDate, completed } = req.body;

  connection.query("INSERT INTO tasks (title, dueDate, completed) VALUES (?, ?, ?)",
    [title, dueDate, completed], 
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      res.status(201).json({
        message: "Task created successfully",
        id: result.insertId
      });
    }
  );
}

function getTaskById(req, res) {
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

  connection.query(
    "UPDATE tasks SET title = ?, dueDate = ?, completed = ? WHERE id = ?",
    [title, dueDate, completed, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if(result.affectedRows === 0) {
        return res.status(404).json({
          message: "Tasks not found"
        });
      }

      res.status(200).json({
        message: "Task updated successfully",
        task: {
          id,
          title,
          dueDate,
          completed
        }
      });
    }
  );
}

function deleteTask(req, res) {
  const {id} = req.params;

  connection.query("DELETE FROM tasks WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Task deleted successfully"
        });
      }

      res.status(200).json({
        message: "Task deleted successfully"
      });
    }
  );
}

module.exports = {
  getTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
};
