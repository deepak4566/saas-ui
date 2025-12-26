import * as React from "react";
import { MOCK_CATEGORIES } from "../data";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnrollButton } from "./EnrollButton";

// --- Components (Duplicated for Prototype) ---
// Ideally these should be shared, but for now we duplicate to keep it self-contained as per previous pattern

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

export default async function CourseDetailsPage({ params }: { params: Promise<{ courseId: string }> }) {
    const { courseId } = await params;

    // Find the course
    let course = null;
    for (const category of MOCK_CATEGORIES) {
        const found = category.courses.find(c => c.id === courseId);
        if (found) {
            course = found;
            break;
        }
    }

    if (!course) {
        notFound();
    }

    return (
        <div className="container py-8 max-w-4xl">
            <div className="mb-6">
                <Link href="/courses" className="text-sm text-muted-foreground hover:underline mb-4 inline-block">
                    &larr; Back to Courses
                </Link>
                <PageHeader
                    title={course.title}
                    subtitle={`Duration: ${course.duration} • ${course.rating} ⭐ (${course.totalReviews} reviews)`}
                />
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2 space-y-8">
                    <section>
                        <h3 className="text-xl font-semibold mb-3">About this Course</h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {course.description}
                        </p>
                    </section>

                    <section>
                        <h3 className="text-xl font-semibold mb-3">What You Will Learn</h3>
                        <ul className="grid gap-2">
                            {course.whatYouWillLearn.map((item, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="h-5 w-5 text-primary shrink-0 mt-0.5"
                                    >
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    <span className="text-muted-foreground">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div>
                    <div className="rounded-xl border bg-card text-card-foreground p-6 sticky top-8">
                        <h3 className="font-semibold text-lg mb-4">Ready to start?</h3>
                        <EnrollButton courseId={course.id} />
                        <p className="text-xs text-center text-muted-foreground">
                            Full lifetime access • Certificate of completion
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
