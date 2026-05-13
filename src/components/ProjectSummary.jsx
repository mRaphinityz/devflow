// ProjectSummary displays task counts for a single project.
//
// These values are calculated from the project's current tasks instead of
// stored separately. That keeps the summary accurate whenever tasks are added,
// deleted, or moved between statuses.
function ProjectSummary({ tasks }) {
  const totalTasks = tasks.length;

  const backlogTasks = tasks.filter((task) => task.status === "backlog").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const reviewTasks = tasks.filter((task) => task.status === "review").length;

  const doneTasks = tasks.filter((task) => task.status === "done").length;

  return (
    <section className="stats-grid project-summary" aria-label="Project summary">
      <article className="stat-card">
        <p className="stat-label">Total tasks</p>
        <strong className="stat-value">{totalTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Backlog</p>
        <strong className="stat-value">{backlogTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">In progress</p>
        <strong className="stat-value">{inProgressTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Review</p>
        <strong className="stat-value">{reviewTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Done</p>
        <strong className="stat-value">{doneTasks}</strong>
      </article>
    </section>
  );
}

export default ProjectSummary;