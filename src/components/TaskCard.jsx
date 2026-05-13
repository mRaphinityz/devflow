import { useState } from "react";
import TaskEditor from "./TaskEditor";

// TaskCard is a reusable presentation component for one task.
//
// It displays task information and exposes user interactions, like editing,
// changing status, or deleting a task, through callback props.
function TaskCard({ task, onUpdateTask, onStatusChange, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);

  const title = task.title || "Untitled task";
  const description = task.description || "No description provided.";
  const type = task.type || "task";
  const priority = task.priority || "medium";
  const status = task.status || "backlog";

  function handleStatusChange(event) {
    onStatusChange(task.id, event.target.value);
  }

  function handleUpdateTask(updatedTaskFields) {
    onUpdateTask(task.id, updatedTaskFields);
    setIsEditing(false);
  }

  function handleDeleteClick() {
    onDeleteTask(task.id);
  }

  if (isEditing) {
    return (
      <article className="card">
        <TaskEditor
          task={task}
          onUpdateTask={handleUpdateTask}
          onCancel={() => setIsEditing(false)}
        />
      </article>
    );
  }

  return (
    <article className="card">
      <header className="card-header">
        <p className="badge">{type}</p>
        <h3 className="card-title">{title}</h3>
      </header>

      <p className="card-description">{description}</p>

      <footer className="task-footer">
        <span className="badge">Priority: {priority}</span>

        <label className="status-control">
          Status
          <select value={status} onChange={handleStatusChange}>
            <option value="backlog">Backlog</option>
            <option value="in-progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </label>

        <button
          className="button-secondary"
          type="button"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>

        <button
          className="button-danger"
          type="button"
          onClick={handleDeleteClick}
        >
          Delete
        </button>
      </footer>
    </article>
  );
}

export default TaskCard;