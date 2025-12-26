import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utility ---
function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// --- Components ---

const Card = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={cn(
			"rounded-2xl border bg-card text-card-foreground",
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
		className={cn("flex flex-col space-y-1.5 p-6 pb-4", className)}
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
		className={cn("font-semibold text-xl leading-none", className)}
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
		className={cn("text-muted-foreground text-sm", className)}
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
			<p className="mt-1 opacity-60">{subtitle}</p>
		</div>
	);
}

function ProgressBar({ value, className }: { value: number; className?: string }) {
	return (
		<div className={cn("h-2 w-full bg-secondary rounded-full overflow-hidden", className)}>
			<div
				className="h-full bg-primary transition-all duration-300 ease-in-out"
				style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
			/>
		</div>
	);
}

// --- Mock Data ---

const MOCK_STATS = {
	coursesCompleted: 12,
	projectsCompleted: 5,
};

const MOCK_COURSES = [
	{
		id: "1",
		title: "Advanced React Patterns",
		progress: 75,
		lastAccessed: "2 hours ago",
		thumbnail: "https://placehold.co/600x400/png", // Placeholder
	},
	{
		id: "2",
		title: "Fullstack Next.js 14",
		progress: 45,
		lastAccessed: "1 day ago",
		thumbnail: "https://placehold.co/600x400/png",
	},
	{
		id: "3",
		title: "UI/UX Design Fundamentals",
		progress: 10,
		lastAccessed: "3 days ago",
		thumbnail: "https://placehold.co/600x400/png",
	},
	{
		id: "4",
		title: "TypeScript Mastery",
		progress: 90,
		lastAccessed: "1 week ago",
		thumbnail: "https://placehold.co/600x400/png",
	}
];

// --- Main Page ---

export default function DashboardPage() {
	return (
		<div className="container py-8 space-y-8">
			<PageHeader
				title="Welcome, Demo User"
				subtitle="Track your learning progress and projects."
			/>

			{/* Stats Section */}
			<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Courses Completed
						</CardTitle>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							className="h-4 w-4 text-muted-foreground"
						>
							<path d="M22 12h-4l-3 9L9 3l-3 9H2" />
						</svg>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{MOCK_STATS.coursesCompleted}</div>
						<p className="text-xs text-muted-foreground">
							+2 from last month
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">
							Projects Completed
						</CardTitle>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth="2"
							className="h-4 w-4 text-muted-foreground"
						>
							<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
							<circle cx="8.5" cy="7" r="4" />
							<polyline points="17 11 19 13 23 9" />
						</svg>
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{MOCK_STATS.projectsCompleted}</div>
						<p className="text-xs text-muted-foreground">
							+1 from last week
						</p>
					</CardContent>
				</Card>
			</div>

			{/* Resume Courses Section */}
			<div>
				<h3 className="text-xl font-semibold mb-4">Resume Courses</h3>
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{MOCK_COURSES.map((course) => (
						<Card key={course.id} className="overflow-hidden">
							<CardHeader className="pb-2">
								<CardTitle className="text-lg">{course.title}</CardTitle>
								<CardDescription>Last accessed {course.lastAccessed}</CardDescription>
							</CardHeader>
							<CardContent>
								<div className="space-y-2">
									<div className="flex justify-between text-sm">
										<span className="text-muted-foreground">Progress</span>
										<span className="font-medium">{course.progress}%</span>
									</div>
									<ProgressBar value={course.progress} />
								</div>
							</CardContent>
							<CardFooter>
								<button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 rounded-md text-sm font-medium transition-colors">
									Continue Learning
								</button>
							</CardFooter>
						</Card>
					))}
				</div>
			</div>
		</div>
	);
}
