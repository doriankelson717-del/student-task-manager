const cors = require("cors")
const logger = require("./middleware/logger");
const taskRoutes = require("./routes/taskRoutes");
const express = require("express");
require("./config/db");
const authRoutes = require("./routes/authRoutes")

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger);

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.get("/student", (req, res,) => {
    res.send("Student Task Manager API is running!");
});
module.exports = app;