# DevFlow

DevFlow is a React workflow management app for software projects. It allows users to create projects, manage tasks, track progress, filter work, and persist changes locally in the browser.

This project was built as a portfolio-focused React application to practice common front-end patterns used in real-world apps, including routing, reusable components, lifted state, controlled forms, derived UI state, and localStorage persistence.

## Features

- Create, edit, and delete projects
- Create, edit, delete, and update tasks
- Project detail pages with React Router
- Task search by title or description
- Task filtering by status, priority, and type
- Task sorting by newest, oldest, priority, status, and type
- Dashboard summary metrics
- Project-level task summary metrics
- Project progress bars based on completed tasks
- localStorage persistence across page refreshes
- Reset demo data option
- Defensive handling for older or incomplete persisted data
- Responsive, portfolio-ready UI

## Tech Stack

- React
- Vite
- React Router
- JavaScript
- CSS
- localStorage

## React Concepts Practiced

This app was built to practice common React concepts, including:

- Component-based architecture
- Props and reusable components
- useState for local and shared state
- useEffect for syncing state with localStorage
- React Router for multi-page navigation
- Controlled form inputs
- Conditional rendering
- Array methods such as map, filter, sort, and flatMap
- Derived state for dashboard metrics, task counts, and progress bars
- Immutable state updates for nested project/task data

## Project Structure

```txt
src/
  components/
    DashboardStats.jsx
    ProjectCard.jsx
    ProjectEditor.jsx
    ProjectForm.jsx
    ProjectSummary.jsx
    TaskCard.jsx
    TaskEditor.jsx
    TaskFilters.jsx
    TaskForm.jsx

  data/
    starterProjects.js

  pages/
    Dashboard.jsx
    ProjectPage.jsx

  App.jsx
  App.css
  index.css
  main.jsx