export interface Lesson {
    id: string;
    title: string;
    duration: string;
    videoUrl: string;
}

export interface Module {
    id: string;
    title: string;
    lessons: Lesson[];
    playlistUrl?: string; // Added playlistUrl
}

export interface Course {
    id: string;
    title: string;
    duration: string;
    description: string;
    whatYouWillLearn: string[];
    rating: number;
    totalReviews: number;
    modules: Module[];
}

export interface Category {
    name: string;
    courses: Course[];
}

export const MOCK_CATEGORIES: Category[] = [
    {
        name: "Web Development",
        courses: [
            {
                id: "wd1",
                title: "HTML5 & CSS3 Fundamentals",
                duration: "4 weeks",
                description: "Master the building blocks of the web. This course covers everything from basic HTML structure to advanced CSS layout techniques including Flexbox and Grid.",
                whatYouWillLearn: [
                    "Semantic HTML5 markup",
                    "CSS3 selectors and specificity",
                    "Responsive design with media queries",
                    "Flexbox and CSS Grid layouts"
                ],
                rating: 4.8,
                totalReviews: 1240,
                modules: [
                    {
                        id: "m1",
                        title: "Introduction to HTML5",
                        playlistUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLexample",
                        lessons: [
                            { id: "l1", title: "Setting up the Environment", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l2", title: "HTML Document Structure", duration: "15:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l3", title: "Semantic Elements", duration: "12:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    },
                    {
                        id: "m2",
                        title: "CSS3 Basics",
                        playlistUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLexample",
                        lessons: [
                            { id: "l4", title: "Selectors and Specificity", duration: "18:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l5", title: "Box Model", duration: "14:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l6", title: "Typography and Colors", duration: "16:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    },
                    {
                        id: "m3",
                        title: "Advanced Layouts",
                        playlistUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=PLexample",
                        lessons: [
                            { id: "l7", title: "Introduction to Flexbox", duration: "20:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l8", title: "Flexbox Properties", duration: "25:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l9", title: "CSS Grid Fundamentals", duration: "30:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "wd2",
                title: "JavaScript: The Weird Parts",
                duration: "6 weeks",
                description: "Deep dive into the under-the-hood mechanics of JavaScript. Understand closures, prototypes, 'this', and how the JS engine works.",
                whatYouWillLearn: [
                    "Execution context and lexical environments",
                    "Closures and scope chains",
                    "Prototypal inheritance",
                    "Asynchronous JavaScript and the Event Loop"
                ],
                rating: 4.9,
                totalReviews: 850,
                modules: [
                    {
                        id: "m1",
                        title: "Execution Contexts",
                        lessons: [
                            { id: "l1", title: "Global Environment", duration: "12:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l2", title: "Hoisting", duration: "15:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    },
                    {
                        id: "m2",
                        title: "Types and Operators",
                        lessons: [
                            { id: "l3", title: "Primitive Types", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l4", title: "Operator Precedence", duration: "12:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l5", title: "Coercion", duration: "14:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "wd3",
                title: "Modern React with Redux",
                duration: "8 weeks",
                description: "Build modern, scalable web applications with React and Redux. Learn hooks, context API, and state management patterns.",
                whatYouWillLearn: [
                    "React Hooks (useState, useEffect, etc.)",
                    "State management with Redux Toolkit",
                    "React Router for navigation",
                    "Performance optimization techniques"
                ],
                rating: 4.7,
                totalReviews: 2100,
                modules: [
                    {
                        id: "m1",
                        title: "React Basics",
                        lessons: [
                            { id: "l1", title: "JSX and Components", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l2", title: "Props and State", duration: "20:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    },
                    {
                        id: "m2",
                        title: "Hooks Deep Dive",
                        lessons: [
                            { id: "l3", title: "useState Hook", duration: "15:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l4", title: "useEffect Hook", duration: "18:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l5", title: "Custom Hooks", duration: "22:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
        ]
    },
    {
        name: "DevOps",
        courses: [
            {
                id: "do1",
                title: "Docker & Kubernetes: The Complete Guide",
                duration: "10 weeks",
                description: "Learn to containerize applications and orchestrate them with Kubernetes. Essential for modern cloud-native development.",
                whatYouWillLearn: [
                    "Docker containers and images",
                    "Docker Compose for multi-container apps",
                    "Kubernetes architecture (Pods, Services, Deployments)",
                    "Helm charts and package management"
                ],
                rating: 4.8,
                totalReviews: 1500,
                modules: [
                    {
                        id: "m1",
                        title: "Docker Fundamentals",
                        lessons: [
                            { id: "l1", title: "What is Docker?", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l2", title: "Installing Docker", duration: "05:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "do2",
                title: "AWS Certified Solutions Architect",
                duration: "12 weeks",
                description: "Prepare for the AWS Solutions Architect Associate exam. Covers EC2, S3, RDS, VPC, and architectural best practices.",
                whatYouWillLearn: [
                    "AWS Global Infrastructure",
                    "Identity and Access Management (IAM)",
                    "Networking with VPC",
                    "Serverless computing with Lambda"
                ],
                rating: 4.9,
                totalReviews: 3200,
                modules: [
                    {
                        id: "m1",
                        title: "IAM and Security",
                        lessons: [
                            { id: "l1", title: "IAM Users and Groups", duration: "15:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
                            { id: "l2", title: "IAM Policies", duration: "12:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "do3",
                title: "CI/CD Pipelines with Jenkins",
                duration: "5 weeks",
                description: "Automate your software delivery process using Jenkins. Learn to build, test, and deploy applications automatically.",
                whatYouWillLearn: [
                    "Jenkins installation and configuration",
                    "Creating declarative pipelines",
                    "Integrating with Git and GitHub",
                    "Automated testing and deployment strategies"
                ],
                rating: 4.6,
                totalReviews: 900,
                modules: [
                    {
                        id: "m1",
                        title: "Jenkins Setup",
                        lessons: [
                            { id: "l1", title: "Installing Jenkins", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
        ]
    },
    {
        name: "Mobile Development",
        courses: [
            {
                id: "md1",
                title: "Flutter & Dart: The Complete Guide",
                duration: "8 weeks",
                description: "Build beautiful, native mobile apps for iOS and Android using a single codebase with Flutter and Dart.",
                whatYouWillLearn: [
                    "Dart programming language fundamentals",
                    "Flutter widget tree and layout system",
                    "State management with Provider/Riverpod",
                    "Native device features access"
                ],
                rating: 4.8,
                totalReviews: 1100,
                modules: [
                    {
                        id: "m1",
                        title: "Dart Basics",
                        lessons: [
                            { id: "l1", title: "Variables and Types", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "md2",
                title: "React Native: Practical Guide",
                duration: "8 weeks",
                description: "Use your React skills to build native mobile apps. Learn navigation, styling, and accessing device APIs.",
                whatYouWillLearn: [
                    "React Native core components",
                    "React Navigation",
                    "Styling with Flexbox",
                    "Publishing to App Store and Play Store"
                ],
                rating: 4.7,
                totalReviews: 1300,
                modules: [
                    {
                        id: "m1",
                        title: "Getting Started",
                        lessons: [
                            { id: "l1", title: "Expo vs CLI", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
            {
                id: "md3",
                title: "iOS Development with Swift",
                duration: "10 weeks",
                description: "Become an iOS developer by mastering Swift and Xcode. Build real-world apps for iPhone and iPad.",
                whatYouWillLearn: [
                    "Swift syntax and object-oriented programming",
                    "UIKit and SwiftUI frameworks",
                    "Core Data for local storage",
                    "Networking with URLSession"
                ],
                rating: 4.9,
                totalReviews: 1800,
                modules: [
                    {
                        id: "m1",
                        title: "Swift Basics",
                        lessons: [
                            { id: "l1", title: "Variables and Constants", duration: "10:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
                        ]
                    }
                ]
            },
        ]
    }
];
