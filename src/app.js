import express from "express";
import { logger } from "./middleware/logger.js";
import tasksRouter from "./routes/tasks.routes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Router
app.use("/api/tasks", tasksRouter);

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
