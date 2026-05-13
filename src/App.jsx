import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import TaskEditor from "./components/TaskEditor";
import ProjectPage from "./pages/ProjectPage";
import { starterProjects } from "./data/starterProjects";
import "./App.css";

const STORAGE_KEY = "devflow-projects";

// App is the top-level component for DevFlow.
//
// App owns project state because projects are shared across multiple pages.
// Keeping this data here lets Dashboard and ProjectPage stay in sync as the
// app becomes interactive.
function App() {
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem(STORAGE_KEY);

    // If this is the user's first visit, seed the app with starter data.
    if (!savedProjects) {
      return starterProjects;
    }

    try {
      return JSON.parse(savedProjects);
    } catch {
      // If localStorage somehow contains invalid JSON, fall back safely.
      // This prevents the app from crashing on load.
      return starterProjects;
    }
  });

  useEffect(() => {
    // Keep localStorage in sync whenever projects change.
    // This gives us persistence across page refreshes.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  function handleAddProject(newProject) {
    // Add new projects at the top so newly created work is immediately visible.
    // We return a new array instead of mutating the existing projects state.
    setProjects((currentProjects) => [newProject, ...currentProjects]);
  }

  function handleUpdateProject(projectId, updatedProjectFields) {
    // Update only the matching project while preserving its existing tasks.
    // This keeps project metadata editable without accidentally wiping task data.
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          ...updatedProjectFields,
        };
      })
    );
  }

  function handleDeleteProject(projectId) {
    // Remove the project from state. The localStorage effect will persist
    // this updated list automatically.
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  function handleAddTask(projectId, newTask) {
    // React state should be treated as immutable.
    // Instead of editing the existing project directly, we create a new projects
    // array and only replace the project that is receiving the new task.
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          tasks: [...(project.tasks ?? []), newTask],
        };
      })
    );
  }

  function handleUpdateTaskStatus(projectId, taskId, newStatus) {
    // Updating nested state means rebuilding each level that changes:
    // projects array -> matching project object -> matching task object.
    //
    // This keeps React state immutable and predictable.
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          tasks: (project.tasks ?? []).map((task) => {
            if (task.id !== taskId) {
              return task;
            }

            return {
              ...task,
              status: newStatus,
            };
          }),
        };
      })
    );
  }

  function handleUpdateTask(projectId, taskId, updatedTaskFields) {
    // Update a task's editable fields while preserving anything else stored
    // on the task object, such as id or future metadata like createdAt.
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          tasks: (project.tasks ?? []).map((task) => {
            if (task.id !== taskId) {
              return task;
            }

            return {
              ...task,
              ...updatedTaskFields,
            };
          }),
        };
      })
    );
  }

  function handleDeleteTask(projectId, taskId) {
    // filter returns a new array containing only the tasks we want to keep.
    // This is the safest way to remove an item from React state.
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        return {
          ...project,
          tasks: (project.tasks ?? []).filter((task) => task.id !== taskId),
        };
      })
    );
  }

  function handleResetProjects() {
    // Reset both React state and localStorage-backed data.
    // Because projects is synced to localStorage with useEffect, updating state
    // here is enough to overwrite the saved version on the next render.
    setProjects(starterProjects);
  }

  return (
    <main className="app-shell">
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              projects={projects}
              onAddProject={handleAddProject}
              onResetProjects={handleResetProjects}
            />
          }
        />

        <Route
          path="/projects/:projectId"
          element={
            <ProjectPage
              projects={projects}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={handleDeleteProject}
              onAddTask={handleAddTask}
              onUpdateTask={handleUpdateTask}
              onUpdateTaskStatus={handleUpdateTaskStatus}
              onDeleteTask={handleDeleteTask}
            />
          }
        />
      </Routes>
    </main>
  );
}

export default App;