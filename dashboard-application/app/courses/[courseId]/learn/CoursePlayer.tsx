"use client";

import * as React from "react";
import { Course, Module, Lesson } from "../../data";
import { toast } from "sonner";
import { cn } from "@ui/lib";
import { PlayCircle, CheckCircle, Circle, ChevronDown, ChevronUp, ExternalLink, ListVideo, Youtube, Loader2 } from "lucide-react";
import Link from "next/link";

export function CoursePlayer({ course }: { course: Course }) {
    const [completedLessons, setCompletedLessons] = React.useState<Set<string>>(new Set());
    const [expandedModules, setExpandedModules] = React.useState<Set<string>>(new Set()); // Default closed
    const [individualViewModules, setIndividualViewModules] = React.useState<Set<string>>(new Set());
    const [redirectingModuleId, setRedirectingModuleId] = React.useState<string | null>(null);

    // Helper to check if a module is completed
    const isModuleCompleted = (module: Module) => {
        return module.lessons.every(lesson => completedLessons.has(lesson.id));
    };

    // Calculate progress based on LESSONS
    const totalLessons = course.modules.reduce((acc, module) => acc + module.lessons.length, 0);
    const completedLessonsCount = completedLessons.size;
    const progress = Math.round((completedLessonsCount / totalLessons) * 100) || 0;

    const toggleLessonCompletion = (lessonId: string) => {
        const newCompleted = new Set(completedLessons);
        if (newCompleted.has(lessonId)) {
            newCompleted.delete(lessonId);
        } else {
            newCompleted.add(lessonId);
            toast.success("Progress saved!");
        }
        setCompletedLessons(newCompleted);
    };

    const toggleModuleCompletion = (module: Module, e: React.MouseEvent) => {
        e.stopPropagation(); // Prevent accordion toggle
        const newCompleted = new Set(completedLessons);
        const allCompleted = module.lessons.every(l => newCompleted.has(l.id));

        if (allCompleted) {
            // Uncheck all
            module.lessons.forEach(l => newCompleted.delete(l.id));
        } else {
            // Check all
            module.lessons.forEach(l => newCompleted.add(l.id));
            toast.success("Module completed!");
        }
        setCompletedLessons(newCompleted);
    };

    const toggleModule = (moduleId: string) => {
        const newExpanded = new Set(expandedModules);
        if (newExpanded.has(moduleId)) {
            newExpanded.delete(moduleId);
        } else {
            newExpanded.add(moduleId);
        }
        setExpandedModules(newExpanded);
    };

    const handleWatchPlaylist = (module: Module) => {
        if (!module.playlistUrl) {
            toast.error("No playlist available for this module.");
            return;
        }
        setRedirectingModuleId(module.id);

        // Simulate buffering/redirect delay
        setTimeout(() => {
            window.open(module.playlistUrl, '_blank');
            setRedirectingModuleId(null);
        }, 2000);
    };

    const handleWatchIndividually = (moduleId: string) => {
        const newView = new Set(individualViewModules);
        newView.add(moduleId);
        setIndividualViewModules(newView);
    };

    return (
        <div className="flex flex-col min-h-screen bg-background">
            {/* Header */}
            <div className="border-b bg-card p-6 shadow-sm sticky top-0 z-10">
                <div className="container max-w-4xl mx-auto">
                    <div className="mb-4">
                        <Link href="/courses" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                            &larr; Back to Courses
                        </Link>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center space-y-4">
                        <h1 className="text-2xl font-bold">{course.title}</h1>

                        <div className="w-full max-w-md space-y-2">
                            <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
                                <span>Course Progress</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {completedLessonsCount} of {totalLessons} lessons completed
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 container max-w-4xl mx-auto py-8 px-4">
                <div className="space-y-6">
                    {course.modules.map((module) => {
                        const isExpanded = expandedModules.has(module.id);
                        const completedInModule = module.lessons.filter(l => completedLessons.has(l.id)).length;
                        const isModuleDone = isModuleCompleted(module);
                        const showIndividual = individualViewModules.has(module.id);
                        const isRedirecting = redirectingModuleId === module.id;

                        return (
                            <div key={module.id} className="border rounded-xl bg-card overflow-hidden shadow-sm">
                                <div
                                    onClick={() => toggleModule(module.id)}
                                    className="w-full p-5 bg-muted/10 hover:bg-muted/20 flex items-center justify-between transition-colors text-left cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        {/* Module Tick Mark - Interactive */}
                                        <button
                                            onClick={(e) => toggleModuleCompletion(module, e)}
                                            className={cn(
                                                "shrink-0 transition-colors hover:scale-110",
                                                isModuleDone ? "text-primary" : "text-muted-foreground/30 hover:text-primary/50"
                                            )}
                                            title={isModuleDone ? "Mark module as incomplete" : "Mark module as complete"}
                                        >
                                            {isModuleDone ? (
                                                <CheckCircle className="h-6 w-6 fill-primary/20" />
                                            ) : (
                                                <Circle className="h-6 w-6" />
                                            )}
                                        </button>

                                        <div>
                                            <div className="font-semibold text-lg">{module.title}</div>
                                            <div className="text-sm text-muted-foreground mt-1">
                                                {completedInModule}/{module.lessons.length} lessons completed
                                            </div>
                                        </div>
                                    </div>
                                    {isExpanded ? (
                                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                                    ) : (
                                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                    )}
                                </div>

                                {isExpanded && (
                                    <div className="border-t">
                                        {isRedirecting ? (
                                            <div className="p-12 flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
                                                <Loader2 className="h-10 w-10 text-primary animate-spin" />
                                                <div>
                                                    <h3 className="font-semibold text-lg">Redirecting to Playlist...</h3>
                                                    <p className="text-muted-foreground text-sm">Please wait while we open the YouTube playlist.</p>
                                                </div>
                                            </div>
                                        ) : !showIndividual ? (
                                            <div className="p-6 grid gap-4 md:grid-cols-2">
                                                <button
                                                    onClick={() => handleWatchPlaylist(module)}
                                                    className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
                                                >
                                                    <div className="p-3 bg-red-100 text-red-600 rounded-full group-hover:scale-110 transition-transform">
                                                        <Youtube className="h-8 w-8" />
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-semibold">Watch Full Playlist</div>
                                                        <div className="text-xs text-muted-foreground mt-1">Open all videos in YouTube</div>
                                                    </div>
                                                </button>

                                                <button
                                                    onClick={() => handleWatchIndividually(module.id)}
                                                    className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed rounded-xl hover:border-primary hover:bg-primary/5 transition-all group"
                                                >
                                                    <div className="p-3 bg-blue-100 text-blue-600 rounded-full group-hover:scale-110 transition-transform">
                                                        <ListVideo className="h-8 w-8" />
                                                    </div>
                                                    <div className="text-center">
                                                        <div className="font-semibold">Watch Individually</div>
                                                        <div className="text-xs text-muted-foreground mt-1">Track progress per video</div>
                                                    </div>
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="divide-y animate-in slide-in-from-top-2 duration-300 bg-muted/5">
                                                <div className="p-2 bg-muted/30 flex justify-between items-center">
                                                    <button
                                                        onClick={() => handleWatchPlaylist(module)}
                                                        className="text-xs font-medium text-primary hover:underline px-3 py-1 flex items-center gap-1"
                                                    >
                                                        <Youtube className="h-3 w-3" />
                                                        Watch Full Module from Playlist
                                                    </button>
                                                    <button
                                                        onClick={() => {
                                                            const newView = new Set(individualViewModules);
                                                            newView.delete(module.id);
                                                            setIndividualViewModules(newView);
                                                        }}
                                                        className="text-xs text-muted-foreground hover:text-primary px-3 py-1"
                                                    >
                                                        Back to Options
                                                    </button>
                                                </div>
                                                <div className="pl-6 border-l-2 border-muted ml-6 my-2">
                                                    {module.lessons.map((lesson) => {
                                                        const isCompleted = completedLessons.has(lesson.id);

                                                        return (
                                                            <div
                                                                key={lesson.id}
                                                                className="flex items-center gap-4 p-4 hover:bg-accent/5 transition-colors group rounded-r-lg"
                                                            >
                                                                <button
                                                                    onClick={() => toggleLessonCompletion(lesson.id)}
                                                                    className="text-muted-foreground hover:text-primary transition-colors shrink-0"
                                                                >
                                                                    {isCompleted ? (
                                                                        <CheckCircle className="h-5 w-5 text-primary fill-primary/20" />
                                                                    ) : (
                                                                        <Circle className="h-5 w-5" />
                                                                    )}
                                                                </button>

                                                                <div className="flex-1 min-w-0">
                                                                    <div className={cn("font-medium", isCompleted && "line-through opacity-70")}>
                                                                        {lesson.title}
                                                                    </div>
                                                                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
                                                                        <PlayCircle className="h-3 w-3" />
                                                                        {lesson.duration}
                                                                    </div>
                                                                </div>

                                                                <a
                                                                    href={lesson.videoUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
                                                                >
                                                                    Watch Video (Link only)
                                                                    <ExternalLink className="h-3 w-3" />
                                                                </a>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
