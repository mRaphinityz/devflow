import { useState } from "react";

// TaskEditor lets users update an existing task.
//
// It keeps temporary edit values locally, then sends the final changes upward
// through onUpdateTask when the user saves.
function TaskEditor({ task, onUpdateTask, onCancel }) {
  const [formData, setFormData] = useState({
    title: task?.title ?? "",
    description: task?.description ?? "",
    type: task?.type ?? "feature",
    priority: task?.priority ?? "medium",
    status: task?.status ?? "backlog",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!title || !description) {
      alert("Please include both a task title and description.");
      return;
    }

    onUpdateTask({
      title,
      description,
      type: formData.type,
      priority: formData.priority,
      status: formData.status,
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div>
        <p className="section-kicker">Edit task</p>
        <h3>Update task details</h3>
      </div>

      <div className="form-field">
        <label htmlFor={`edit-title-${task.id}`}>Task title</label>
        <input
          id={`edit-title-${task.id}`}
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor={`edit-description-${task.id}`}>Description</label>
        <textarea
          id={`edit-description-${task.id}`}
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`edit-type-${task.id}`}>Type</label>
          <select
            id={`edit-type-${task.id}`}
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="feature">Feature</option>
            <option value="bug">Bug</option>
            <option value="chore">Chore</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor={`edit-priority-${task.id}`}>Priority</label>
          <select
            id={`edit-priority-${task.id}`}
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor={`edit-status-${task.id}`}>Status</label>
          <select
            id={`edit-status-${task.id}`}
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="backlog">Backlog</option>
            <option value="in-progress">In Progress</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>

      <div className="button-row">
        <button className="button-primary" type="submit">
          Save task
        </button>

        <button className="button-secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskEditor;