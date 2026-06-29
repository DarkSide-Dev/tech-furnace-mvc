# Tech Furnace MVC Example

This is a small MVC project built as a companion example for the Tech Furnace MVC newsletter.

It intentionally uses a simple task list so the architecture is easy to see:

- Model: owns task data and rules.
- View: renders HTML for the user.
- Controller: receives requests, calls the model/repository, and chooses the response.
- Routes: map URLs to controller actions.

## Run It

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000/tasks
```

## Project Structure

```txt
src/
  app.ts
  server.ts
  controllers/
    taskController.ts
  models/
    Task.ts
    taskRepository.ts
  routes/
    taskRoutes.ts
  views/
    tasks/
      index.ejs
  public/
    styles.css
tests/
  Task.test.ts
```

## MVC Flow

Listing tasks:

```txt
GET /tasks
-> taskRoutes
-> taskController.index
-> taskRepository.findAll
-> views/tasks/index.ejs
-> HTML response
```

Creating a task:

```txt
POST /tasks
-> taskController.create
-> new Task(...)
-> taskRepository.save(...)
-> redirect to /tasks
```

Completing a task:

```txt
POST /tasks/:id/complete
-> taskController.complete
-> taskRepository.findById(...)
-> task.complete()
-> redirect to /tasks
```

## Key Lesson

MVC is about separation of responsibilities, not just creating three folders.

In this project:

- The `Task` model protects rules such as "title is required" and "a completed task cannot be completed again".
- The controller coordinates the request and response, but does not own task rules.
- The EJS view displays tasks, but does not decide business behavior.

## Useful Commands

```bash
npm run typecheck
npm test
npm start
```
