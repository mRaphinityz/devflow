import DashboardStats from "../components/DashboardStats";
import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

// Dashboard is the home page for DevFlow.
//
// It receives projects from App through props. This keeps our data flow clear:
// App owns the state, while Dashboard focuses on presenting that state.
function Dashboard({ projects, onAddProject, onResetProjects }) {
  return (
    <section>
      <header className="page-header dashboard-header">
        <div>
          <p className="page-eyebrow">Workflow Manager</p>
          <h1 className="page-title">DevFlow</h1>
          <p className="page-description">
            Manage software projects, bugs, and tasks in one clean workflow.
          </p>
        </div>

        <button
          className="button-secondary"
          type="button"
          onClick={onResetProjects}
        >
          Reset demo data
        </button>
      </header>

      <DashboardStats projects={projects} />

      <ProjectForm onAddProject={onAddProject} />

      <div className="section-heading">
        <div>
          <h2>Projects</h2>
          <p>Track active work across your development projects.</p>
        </div>
      </div>

      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;