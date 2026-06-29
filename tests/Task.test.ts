import { describe, expect, it } from "vitest";
import { Task } from "../src/models/Task.js";

describe("Task model", () => {
  it("requires a title", () => {
    expect(() => new Task("1", "   ")).toThrow("Task title is required");
  });

  it("marks a todo task as done", () => {
    const task = new Task("1", "Write newsletter");

    task.complete();

    expect(task.status).toBe("done");
  });

  it("does not complete a task twice", () => {
    const task = new Task("1", "Avoid fat controllers", "done");

    expect(() => task.complete()).toThrow("Task is already completed");
  });
});
