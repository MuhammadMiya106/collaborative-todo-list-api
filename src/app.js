const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const app = express();

app.use(express.json({ limit: "10kb" }));
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Collaborative To-Do List API is running." });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;