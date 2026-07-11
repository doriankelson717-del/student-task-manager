const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");
const express = require("express");
const app = express();
app.use(express.json());

app.use("/tasks", taskRoutes);
app.use(logger);
app.get("/student", (req, res,) => {
    res.send("Student Task Manager API is running!");
});
module.exports = app;