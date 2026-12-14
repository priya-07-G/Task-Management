require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware: read JSON from the request body
app.use(express.json());

// Check server status
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Task Management API is running" });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Error handling (must be last)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start the server only after the database is connected
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
