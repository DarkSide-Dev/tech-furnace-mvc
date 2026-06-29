export type TaskStatus = "todo" | "done";

export class Task {
  public title: string;
  public status: TaskStatus;

  constructor(
    public readonly id: string,
    title: string,
    status: TaskStatus = "todo"
  ) {
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      throw new Error("Task title is required");
    }

    this.title = normalizedTitle;
    this.status = status;
  }

  complete() {
    if (this.status === "done") {
      throw new Error("Task is already completed");
    }

    this.status = "done";
  }
}
