import * as React from "react";
import { MOCK_CATEGORIES } from "../../data";
import { notFound } from "next/navigation";
import { CoursePlayer } from "./CoursePlayer";

export default async function LearningPage({ params }: { params: Promise<{ courseId: string }> }) {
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

    return <CoursePlayer course={course} />;
}
