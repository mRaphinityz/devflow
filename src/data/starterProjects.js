// starterPorjects give the app realistic mock data while we build the UI
export const starterProjects = [
    {
        id: "project-1",
        name: "Portfolio Website",
        description: "Build and deploy a personal develope portfolio.",
        status: "active",
        tasks: [
            {
                id: "task-1",
                title: "Create homepage layout",
                description: "Design the hero section, navigation, and project previews.",
                type: "feature",
                priority: "high",
                status: "in-progress",
            },
            {
                id: "task-2",
                title: "Fix mobile navbar",
                desceription: "Navbar overlaps content on small screens.",
                type: "bug",
                priority: "medium",
                status: "backlog",
            },    
        ],
    },
    {
        id: "project-2",
        name: "Bug Tracker API",
        description: "Design a backend API for tracking software bugs.",
        status: "planning",
        tasks: [
            {
                id: "task-3",
                title: "Plan database schema",
                description: "Define users, projects, tasks, and comments tables.",
                type: "chore",
                priority: "high",
                status: "backlog",
            },
        ],
     },
    {
        id: "project-3",
        name: "React Learning App",
        description: "Practice reusable components, hooks, and routing.",
        status: "active",
        tasks: [],
    },
];