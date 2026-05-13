// DashboardStats displays high-level metrics calculated from project data.
//
// These stats are derived from the current projects array instead of stored
// separately. That keeps the UI accurate whenever tasks are added, deleted,
// updated, or reset.
function DashboardStats({ projects }) {
  const allTasks = projects.flatMap((project) => project.tasks ?? []);

  const totalProjects = projects.length;
  const totalTasks = allTasks.length;
  const completedTasks = allTasks.filter((task) => task.status === "done").length;
  const activeTasks = totalTasks - completedTasks;

  return (
    <section className="stats-grid" aria-label="Dashboard summary">
      <article className="stat-card">
        <p className="stat-label">Projects</p>
        <strong className="stat-value">{totalProjects}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Total tasks</p>
        <strong className="stat-value">{totalTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Completed</p>
        <strong className="stat-value">{completedTasks}</strong>
      </article>

      <article className="stat-card">
        <p className="stat-label">Active tasks</p>
        <strong className="stat-value">{activeTasks}</strong>
      </article>
    </section>
  );
}

export default DashboardStats;