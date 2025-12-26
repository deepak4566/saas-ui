"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function EnrollButton({ courseId }: { courseId: string }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = React.useState(false);

    const handleEnroll = async () => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        toast.success("Congrats! You have successfully enrolled.");

        // Redirect to learning page
        router.push(`/courses/${courseId}/learn`);
        setIsLoading(false);
    };

    return (
        <button
            onClick={handleEnroll}
            disabled={isLoading}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 rounded-md font-medium transition-colors mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isLoading ? "Enrolling..." : "Enroll Now"}
        </button>
    );
}
