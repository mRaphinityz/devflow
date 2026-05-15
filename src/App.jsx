import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import ThemeToggle from "./components/ThemeToggle";
import ProjectPage from "./pages/ProjectPage";
import { starterProjects } from "./data/starterProjects";
import "./App.css";

const STORAGE_KEY = "devflow-projects";
const THEME_STORAGE_KEY = "devflow-theme";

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

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    // Keep localStorage in sync whenever projects change.
    // This gives us persistence across page refreshes.
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    // Store the user's theme preference and apply it to the root HTML element.
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function handleAddProject(newProject) {
    setProjects((currentProjects) => [newProject, ...currentProjects]);
  }

  function handleUpdateProject(projectId, updatedProjectFields) {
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
    setProjects((currentProjects) =>
      currentProjects.filter((project) => project.id !== projectId)
    );
  }

  function handleAddTask(projectId, newTask) {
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
    setProjects(starterProjects);
  }

  function handleToggleTheme() {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  }

  return (
    <main className="app-shell">
      <div className="app-toolbar">
        <ThemeToggle theme={theme} onToggleTheme={handleToggleTheme} />
      </div>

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