import { useState } from "react";

// ProjectForm manages the temporary form state for creating a new project.
//
// It does not update the projects array directly. Instead, it sends a new
// project object upward through onAddProject so App can update the source of truth.
function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "planning",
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

    const name = formData.name.trim();
    const description = formData.description.trim();

    // Keep incomplete projects out of app state.
    // A project needs enough information to be useful on the dashboard.
    if (!name || !description) {
      return;
    }

    onAddProject({
      id: crypto.randomUUID(),
      name,
      description,
      status: formData.status,
      tasks: [],
    });

    setFormData({
      name: "",
      description: "",
      status: "planning",
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div>
        <p className="section-kicker">Create project</p>
        <h2>Add a new workflow</h2>
      </div>

      <div className="form-field">
        <label htmlFor="projectName">Project name</label>
        <input
          id="projectName"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Example: Client Portal Redesign"
        />
      </div>

      <div className="form-field">
        <label htmlFor="projectDescription">Description</label>
        <textarea
          id="projectDescription"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Briefly describe the project goal..."
          rows="4"
        />
      </div>

      <div className="form-field">
        <label htmlFor="projectStatus">Status</label>
        <select
          id="projectStatus"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="planning">Planning</option>
          <option value="active">Active</option>
          <option value="paused">Paused</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <button className="button-primary" type="submit">
        Add project
      </button>
    </form>
  );
}

export default ProjectForm;