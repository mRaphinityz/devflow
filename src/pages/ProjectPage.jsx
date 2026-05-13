import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProjectEditor from "../components/ProjectEditor";
import ProjectSummary from "../components/ProjectSummary";
import TaskCard from "../components/TaskCard";
import TaskFilters from "../components/TaskFilters";
import TaskForm from "../components/TaskForm";

// ProjectPage is responsible for rendering one specific project.
//
// It receives the full projects array from App, then uses the projectId from
// the URL to find the project that should be displayed.
function ProjectPage({
  projects,
  onUpdateProject,
  onDeleteProject,
  onAddTask,
  onUpdateTask,
  onUpdateTaskStatus,
  onDeleteTask,
}) {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [isEditingProject, setIsEditingProject] = useState(false);

  const [filters, setFilters] = useState({
    searchTerm: "",
    status: "all",
    priority: "all",
    type: "all",
    sortBy: "newest",
  });

  const project = projects.find((project) => project.id === projectId);

  if (!project) {
    return (
      <section>
        <h1 className="page-title">Project not found</h1>
        <p className="page-description">
          The project you are looking for does not exist.
        </p>
        <Link className="button-link" to="/">
          Back to dashboard
        </Link>
      </section>
    );
  }

  const tasks = project.tasks ?? [];

  const normalizedSearchTerm = filters.searchTerm.trim().toLowerCase();

  const filteredTasks = tasks.filter((task) => {
    // LocalStorage can contain older task objects from earlier versions
    // of the app. These fallbacks prevent the UI from crashing if a field
    // is missing or not stored as a string.
    const taskTitle = task.title ?? "";
    const taskDescription = task.description ?? "";

    const matchesSearch =
      taskTitle.toLowerCase().includes(normalizedSearchTerm) ||
      taskDescription.toLowerCase().includes(normalizedSearchTerm);

    const matchesStatus =
      filters.status === "all" || task.status === filters.status;

    const matchesPriority =
      filters.priority === "all" || task.priority === filters.priority;

    const matchesType = filters.type === "all" || task.type === filters.type;

    return matchesSearch && matchesStatus && matchesPriority && matchesType;
  });

  const sortedTasks = [...filteredTasks].sort((firstTask, secondTask) => {
    const priorityOrder = {
      high: 1,
      medium: 2,
      low: 3,
    };

    const statusOrder = {
      backlog: 1,
      "in-progress": 2,
      review: 3,
      done: 4,
    };

    if (filters.sortBy === "oldest") {
      return firstTask.id.localeCompare(secondTask.id);
    }

    if (filters.sortBy === "priority") {
      return (
        (priorityOrder[firstTask.priority] ?? 99) -
        (priorityOrder[secondTask.priority] ?? 99)
      );
    }

    if (filters.sortBy === "status") {
      return (
        (statusOrder[firstTask.status] ?? 99) -
        (statusOrder[secondTask.status] ?? 99)
      );
    }

    if (filters.sortBy === "type") {
      const firstType = firstTask.type ?? "";
      const secondType = secondTask.type ?? "";

      return firstType.localeCompare(secondType);
    }

    // Newest first is the default. With our current IDs, starter tasks have
    // predictable IDs and new tasks use random UUIDs. Later we can improve this
    // by adding a createdAt timestamp to each task.
    return secondTask.id.localeCompare(firstTask.id);
  });

  function handleFilterChange(name, value) {
    // Keep filter state grouped in one object so adding future filters is simple.
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  }

  function handleProjectUpdate(projectId, updatedProjectFields) {
    onUpdateProject(projectId, updatedProjectFields);
    setIsEditingProject(false);
  }

  function handleProjectDelete() {
    const shouldDelete = window.confirm(
      `Delete "${project.name}"? This will also delete all of its tasks.`
    );

    if (!shouldDelete) {
      return;
    }

    onDeleteProject(project.id);
    navigate("/");
  }

  function handleAddTaskToProject(newTask) {
    onAddTask(project.id, newTask);
  }

  function handleTaskStatusChange(taskId, newStatus) {
    onUpdateTaskStatus(project.id, taskId, newStatus);
  }

function handleTaskUpdate(taskId, updatedTaskFields) {
  onUpdateTask(project.id, taskId, updatedTaskFields);
}

  function handleTaskDelete(taskId) {
    onDeleteTask(project.id, taskId);
  }

  return (
    <section>
      <Link className="text-link" to="/">
        ← Back to dashboard
      </Link>

      <header className="page-header project-header">
        <div>
          <p className="page-eyebrow">{project.status}</p>
          <h1 className="page-title">{project.name}</h1>
          <p className="page-description">{project.description}</p>
        </div>

        <div className="button-row">
          <button
            className="button-secondary"
            type="button"
            onClick={() => setIsEditingProject(true)}
          >
            Edit project
          </button>

          <button
            className="button-danger"
            type="button"
            onClick={handleProjectDelete}
          >
            Delete project
          </button>
        </div>
      </header>

      {isEditingProject && (
        <ProjectEditor
          project={project}
          onUpdateProject={handleProjectUpdate}
          onCancel={() => setIsEditingProject(false)}
        />
      )}

      <ProjectSummary tasks={tasks} />

      <TaskForm onAddTask={handleAddTaskToProject} />

      <section>
        <div className="section-heading">
          <div>
            <h2>Tasks</h2>
            <p>
              Showing {filteredTasks.length} of {tasks.length} tasks
            </p>
          </div>
        </div>

        <TaskFilters filters={filters} onFilterChange={handleFilterChange} />

        {tasks.length === 0 ? (
          <p className="empty-state">
            No tasks yet. This project is ready for planning.
          </p>
        ) : sortedTasks.length === 0 ? (
          <p className="empty-state">No tasks match your current filters.</p>
        ) : (
          <div className="task-list">
            {sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onUpdateTask={handleTaskUpdate}
                onStatusChange={handleTaskStatusChange}
                onDeleteTask={handleTaskDelete}
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

export default ProjectPage;