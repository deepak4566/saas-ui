import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MOCK_PROJECTS } from "./data";
import { ArrowUpRight } from "lucide-react";

// --- Utility ---
function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// --- Components (Matching Course Page Style) ---

const Card = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "rounded-2xl border bg-card text-card-foreground shadow-sm",
            className,
        )}
        {...props}
    />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex flex-col space-y-1.5 p-6", className)}
        {...props}
    />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
    HTMLParagraphElement,
    React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
    <h3
        ref={ref}
        className={cn("font-semibold text-xl leading-none tracking-tight", className)}
        {...props}
    />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
    HTMLParagraphElement,
    React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
    <p
        ref={ref}
        className={cn("text-sm text-muted-foreground", className)}
        {...props}
    />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex items-center p-6 pt-0", className)}
        {...props}
    />
));
CardFooter.displayName = "CardFooter";

function PageHeader({
    title,
    subtitle,
}: {
    title: string;
    subtitle?: string;
}) {
    return (
        <div className="mb-8">
            <h2 className="font-bold text-2xl lg:text-3xl">{title}</h2>
            <p className="mt-1 text-muted-foreground">{subtitle}</p>
        </div>
    );
}

function DifficultyBadge({ difficulty }: { difficulty: string }) {
    let colorClass = "bg-secondary text-secondary-foreground";
    if (difficulty === "Beginner") colorClass = "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
    if (difficulty === "Intermediate") colorClass = "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    if (difficulty === "Advanced") colorClass = "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";

    return (
        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", colorClass)}>
            {difficulty}
        </span>
    );
}

// --- Main Page ---

export default function ProjectsPage() {
    return (
        <div className="container py-8 space-y-8">
            <PageHeader
                title="Real Time Projects"
                subtitle="Apply your skills with hands-on projects."
            />

            <div className="space-y-8">
                {MOCK_PROJECTS.map((category) => (
                    <div key={category.name}>
                        <h3 className="text-xl font-semibold mb-4">{category.name}</h3>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {category.projects.map((project) => (
                                <Card key={project.id} className="flex flex-col hover:shadow-md transition-all duration-200">
                                    <CardHeader>
                                        <div className="flex justify-between items-start mb-2">
                                            <DifficultyBadge difficulty={project.difficulty} />
                                        </div>
                                        <CardTitle className="mb-2">{project.title}</CardTitle>
                                        <CardDescription className="line-clamp-2">
                                            {project.description}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="flex-1">
                                        <div className="flex flex-wrap gap-2 mt-auto">
                                            {project.skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </CardContent>
                                    <CardFooter>
                                        <button className="w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                                            Start Project
                                        </button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
