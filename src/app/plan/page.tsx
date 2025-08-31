
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { generatePlanForDay } from "@/lib/plan";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

function DayProgressIndicator({ progress }: { progress: number }) {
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

function DayCard({ day, user }: { day: number; user: any }) {
  const [progress, setProgress] = useState(0);
  const workout = generatePlanForDay(day, user);

  useEffect(() => {
    if (workout.focus === 'Rest') {
      setProgress(0);
      return;
    }

    try {
      const storedProgress = localStorage.getItem(`plan_day_${day}_progress`);
      const completedExercises = storedProgress ? JSON.parse(storedProgress) : [];
      const progressPercentage = workout.exercises.length > 0
        ? (completedExercises.length / workout.exercises.length) * 100
        : 0;
      setProgress(Math.min(100, progressPercentage));
    } catch (error) {
      console.error("Failed to calculate progress", error);
      setProgress(0);
    }
  }, [day, user, workout]);

  const isComplete = progress >= 100;

  const cardContent = (
    <Card className={`text-center transition-all ${isComplete ? 'opacity-70' : 'hover:border-primary hover:shadow-lg'}`}>
      <CardHeader>
        <CardTitle>Day {day}</CardTitle>
        <CardDescription>{workout.focus}</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center items-center">
        <DayProgressIndicator progress={progress} />
      </CardContent>
    </Card>
  );

  if (isComplete || workout.focus === 'Rest') {
    return <div className="cursor-not-allowed">{cardContent}</div>;
  }

  return (
    <Link href={`/plan/${day}`} key={day}>
        {cardContent}
    </Link>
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
                    A personalized plan to get you stronger. Click a day to see your workout. Completed days are not clickable.
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {days.map(day => (
                    <DayCard key={day} day={day} user={user} />
                ))}
            </div>
        </div>
    );
}
