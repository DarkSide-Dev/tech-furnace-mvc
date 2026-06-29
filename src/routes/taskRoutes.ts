import { Router } from "express";
import { taskController } from "../controllers/taskController.js";

export const taskRoutes = Router();

taskRoutes.get("/tasks", taskController.index);
taskRoutes.post("/tasks", taskController.create);
taskRoutes.post("/tasks/:id/complete", taskController.complete);
