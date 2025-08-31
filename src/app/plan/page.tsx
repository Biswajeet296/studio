
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { generatePlanForDay } from "@/lib/plan";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";


function DayProgressIndicator({ day, user }: { day: number, user: any }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const workout = generatePlanForDay(day, user);
        if (workout.focus === 'Rest') {
            // For simplicity, we can mark rest days as 100% complete if desired, or just show 0.
            // Let's show 0 unless we want a different logic for "completing" a rest day.
            setProgress(0);
            return;
        }

        try {
            const storedProgress = localStorage.getItem(`plan_day_${day}_progress`);
            const completedExercises = storedProgress ? JSON.parse(storedProgress) : [];
            const progressPercentage = (completedExercises.length / workout.exercises.length) * 100;
            // Ensure progress doesn't exceed 100%
            setProgress(Math.min(100, progressPercentage));
        } catch (error) {
            console.error("Failed to calculate progress", error);
            setProgress(0); // Default to 0 on error
        }
    }, [day, user]);

    return (
        <div className="relative h-20 w-20">
             <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-gray-200 dark:text-gray-700" strokeWidth="2"></circle>
                <circle
                    cx="18" cy="18" r="16" fill="none"
                    className="stroke-current text-primary"
                    strokeWidth="2"
                    strokeDasharray={`${progress}, 100`}
                    strokeLinecap="round"
                    transform="rotate(-90 18 18)"
                ></circle>
            </svg>
             <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
            </div>
        </div>
    );
}

export default function PlanPage() {
    const { user, loading } = useUserSession();
    const router = useRouter();

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
            </div>
        );
    }
    
    if (!user) {
        router.replace('/login');
        return null;
    }

    const days = Array.from({ length: 30 }, (_, i) => i + 1);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-4xl">Your 30-Day Plan</h1>
                <p className="text-muted-foreground">
                    A personalized plan to get you stronger. Click a day to see your workout.
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {days.map(day => {
                     const workout = generatePlanForDay(day, user);
                     return (
                        <Link href={`/plan/${day}`} key={day}>
                            <Card className="hover:border-primary hover:shadow-lg transition-all text-center">
                                <CardHeader>
                                    <CardTitle>Day {day}</CardTitle>
                                    <CardDescription>{workout.focus}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex justify-center items-center">
                                    <DayProgressIndicator day={day} user={user} />
                                </CardContent>
                            </Card>
                        </Link>
                     )
                })}
            </div>
        </div>
    );
}
