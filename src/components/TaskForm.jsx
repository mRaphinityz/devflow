import { useState } from "react";

// TaskForm manages the temporary form state for creating a new task.
//
// The form does not directly modify the project data. Instead, it calls
// onAddTask with a new task object and lets the parent component decide
// how the app state should be updated.
function TaskForm({ onAddTask }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "feature",
    priority: "medium",
    status: "backlog",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    // Use the input's name attribute to update the matching form field.
    // This keeps one change handler flexible enough for every form input.
    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const title = formData.title.trim();
    const description = formData.description.trim();

    // Basic validation keeps empty tasks out of our app state.
    if (!title || !description) {
      return;
    }

    onAddTask({
      id: crypto.randomUUID(),
      title,
      description,
      type: formData.type,
      priority: formData.priority,
      status: formData.status,
    });

    // Reset the form after a successful submit.
    setFormData({
      title: "",
      description: "",
      type: "feature",
      priority: "medium",
      status: "backlog",
    });
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a task</h2>

      <div className="form-field">
        <label htmlFor="title">Task title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Build login page"
        />
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the task clearly..."
          rows="4"
        />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="type">Type</label>
          <select
            id="type"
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
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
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
          <label htmlFor="status">Status</label>
          <select
            id="status"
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

      <button className="button-primary" type="submit">
        Add task
      </button>
    </form>
  );
}

export default TaskForm;