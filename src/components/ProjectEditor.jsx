import { useState } from "react";

// ProjectEditor lets users update an existing project's core details.
//
// It keeps temporary edit form state locally, then sends the final changes
// upward through onUpdateProject when the user saves.
function ProjectEditor({ project, onUpdateProject, onCancel }) {
  const [formData, setFormData] = useState({
    name: project.name ?? "",
    description: project.description ?? "",
    status: project.status ?? "planning",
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

    // A project needs a name and description to be useful on the dashboard.
    if (!name || !description) {
      return;
    }

    onUpdateProject(project.id, {
      name,
      description,
      status: formData.status,
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div>
        <p className="section-kicker">Edit project</p>
        <h2>Update project details</h2>
      </div>

      <div className="form-field">
        <label htmlFor="editProjectName">Project name</label>
        <input
          id="editProjectName"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-field">
        <label htmlFor="editProjectDescription">Description</label>
        <textarea
          id="editProjectDescription"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </div>

      <div className="form-field">
        <label htmlFor="editProjectStatus">Status</label>
        <select
          id="editProjectStatus"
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

      <div className="button-row">
        <button className="button-primary" type="submit">
          Save changes
        </button>

        <button className="button-secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProjectEditor;