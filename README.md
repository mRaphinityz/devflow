# DevFlow

DevFlow is a React workflow management app for software projects. Users can create projects, manage tasks, track progress, filter work, and save changes locally in the browser.

## Features

- Create, edit, and delete projects
- Create, edit, delete, and update tasks
- Search, filter, and sort tasks
- Dashboard and project-level summary metrics
- Project progress bars based on completed tasks
- React Router project detail pages
- localStorage persistence across page refreshes
- Reset demo data option
- Responsive UI

## Tech Stack

- React
- Vite
- React Router
- JavaScript
- CSS
- localStorage

## Getting Started

### Prerequisites

Make sure you have Node.js and npm installed.

```bash
node -v
npm -v
```

### Installation

Clone the repository:

```bash
git clone https://github.com/mRaphinityz/devflow.git
```

Navigate into the project folder:

```bash
cd devflow
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

```txt
http://localhost:5173
```

## Usage

From the dashboard, users can create new projects, view project progress, and open individual project pages.

Inside a project, users can add tasks, edit task details, update task status, delete tasks, and use search/filter/sort controls to manage the task list.

Project and task changes are saved with localStorage, so data remains available after refreshing the browser.

## Project Structure

```txt
src/
  components/
  data/
  pages/
  App.jsx
  App.css
  index.css
  main.jsx
```

## Available Scripts

Run the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Future Improvements

- Add createdAt timestamps for accurate newest/oldest sorting
- Extract reusable constants and custom hooks
- Add dark mode
- Add drag-and-drop task columns
- Add screenshots and a live demo link
- Add backend or mock API integration