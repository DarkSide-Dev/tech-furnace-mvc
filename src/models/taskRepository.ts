import { Task } from "./Task.js";

class TaskRepository {
  private tasks: Task[] = [
    new Task("1", "Write the MVC edition for Tech Furnace"),
    new Task("2", "Keep controllers thin"),
    new Task("3", "Move business rules into the model")
  ];

  findAll() {
    return [...this.tasks];
  }

  findById(id: string) {
    return this.tasks.find((task) => task.id === id);
  }

  save(task: Task) {
    this.tasks.push(task);
  }
}

export const taskRepository = new TaskRepository();
