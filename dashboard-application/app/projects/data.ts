export interface Project {
    id: string;
    title: string;
    description: string;
    skills: string[];
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    category: string;
}

export interface ProjectCategory {
    name: string;
    projects: Project[];
}

export const MOCK_PROJECTS: ProjectCategory[] = [
    {
        name: "Web Development",
        projects: [
            {
                id: "p1",
                title: "E-commerce Dashboard",
                description: "Build a comprehensive admin dashboard for an online store with charts and data tables.",
                skills: ["React", "Tailwind CSS", "Recharts"],
                difficulty: "Intermediate",
                category: "Web Development"
            },
            {
                id: "p2",
                title: "Social Media Feed",
                description: "Create a responsive social media feed with infinite scroll and like functionality.",
                skills: ["Next.js", "TypeScript", "Infinite Scroll"],
                difficulty: "Beginner",
                category: "Web Development"
            },
            {
                id: "p3",
                title: "Real-time Chat App",
                description: "Develop a chat application with real-time messaging using WebSockets.",
                skills: ["Socket.io", "Node.js", "React"],
                difficulty: "Advanced",
                category: "Web Development"
            }
        ]
    },
    {
        name: "DevOps",
        projects: [
            {
                id: "p4",
                title: "CI/CD Pipeline Setup",
                description: "Set up a complete CI/CD pipeline for a Node.js application using GitHub Actions.",
                skills: ["GitHub Actions", "Docker", "AWS"],
                difficulty: "Intermediate",
                category: "DevOps"
            },
            {
                id: "p5",
                title: "Kubernetes Cluster Deployment",
                description: "Deploy a microservices application to a Kubernetes cluster.",
                skills: ["Kubernetes", "Helm", "Terraform"],
                difficulty: "Advanced",
                category: "DevOps"
            }
        ]
    },
    {
        name: "Mobile Development",
        projects: [
            {
                id: "p6",
                title: "Task Management App",
                description: "Build a cross-platform task management app with offline capabilities.",
                skills: ["React Native", "Redux", "SQLite"],
                difficulty: "Intermediate",
                category: "Mobile Development"
            }
        ]
    }
];
