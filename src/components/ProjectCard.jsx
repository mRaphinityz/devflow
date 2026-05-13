import { Link } from "react-router";

// ProjectCard is a reusable presentation component.
//
// It receives one project object through props and focuses only on
// displaying that project. This keeps Dashboard cleaner and makes
// the card easy to reuse elsewhere later.
function ProjectCard({ project }) {
  // Defensively default tasks to an empty array because localStorage may contain
  // project objects from older versions of the app.
  const tasks = project.tasks ?? [];

  const taskCount = tasks.length;

  const completedTaskCount = tasks.filter(
    (task) => task.status === "done"
  ).length;

  // Progress is derived from the current tasks instead of stored separately.
  // This keeps the card accurate whenever tasks are added, deleted, or updated.
  const progressPercentage =
    taskCount === 0 ? 0 : Math.round((completedTaskCount / taskCount) * 100);

  return (
    <article className="card">
      <header className="card-header">
        <p className="badge">{project.status}</p>
        <h2 className="card-title">{project.name}</h2>
      </header>

      <p className="card-description">{project.description}</p>

      <div className="progress-block">
        <div className="progress-header">
          <p className="card-meta">
            {completedTaskCount} / {taskCount} tasks completed
          </p>
          <strong>{progressPercentage}%</strong>
        </div>

        {/*
          The width is dynamic because it depends on the calculated percentage.
          In a larger app, we could extract this into a reusable ProgressBar
          component once we need it in more than one place.
        */}
        <div
          className="progress-track"
          role="progressbar"
          aria-label={`${project.name} completion progress`}
          aria-valuenow={progressPercentage}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <Link className="button-link" to={`/projects/${project.id}`}>
        View project
      </Link>
    </article>
  );
}

export default ProjectCard;