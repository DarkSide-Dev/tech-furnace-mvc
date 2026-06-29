import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import { Task } from "../models/Task.js";
import { taskRepository } from "../models/taskRepository.js";

function renderTaskList(res: Response, statusCode = 200, error?: string) {
  return res.status(statusCode).render("tasks/index", {
    pageTitle: "Tech Furnace MVC Tasks",
    tasks: taskRepository.findAll(),
    error
  });
}

export const taskController = {
  index(_req: Request, res: Response) {
    return renderTaskList(res);
  },

  create(req: Request, res: Response) {
    try {
      const task = new Task(randomUUID(), String(req.body.title ?? ""));

      taskRepository.save(task);

      return res.redirect("/tasks");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error";

      return renderTaskList(res, 400, message);
    }
  },

  complete(req: Request, res: Response) {
    const taskId = String(req.params.id ?? "");
    const task = taskRepository.findById(taskId);

    if (!task) {
      return res.status(404).send("Task not found");
    }

    try {
      task.complete();

      return res.redirect("/tasks");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error";

      return renderTaskList(res, 400, message);
    }
  }
};
