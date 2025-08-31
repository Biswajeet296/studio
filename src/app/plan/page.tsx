
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { generatePlanForDay } from "@/lib/plan";
import { useEffect, useState } from "react";
import { Loader2, CheckCircle, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

function DayProgressIndicator({ progress }: { progress: number }) {
  const roundedProgress = Math.round(progress);

  if (roundedProgress >= 100) {
    return <CheckCircle className="h-6 w-6 text-green-500" />;
  }

  return (
    <div className="relative h-8 w-8">
      <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-muted" strokeWidth="4"></circle>
        <circle
          cx="18" cy="18" r="16" fill="none"
          className="stroke-current text-primary"
          strokeWidth="4"
          strokeDasharray={`${roundedProgress}, 100`}
          strokeLinecap="round"
          transform="rotate(-90 18 18)"
        ></circle>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-primary">{roundedProgress > 0 ? `${roundedProgress}%` : ''}</span>
      </div>
    </div>
  );
}

function DayCard({ day, user }: { day: number; user: any }) {
  const [progress, setProgress] = useState(0);
  const workout = generatePlanForDay(day, user);

  useEffect(() => {
    if (workout.focus === 'Rest') {
      setProgress(100); // Rest days are considered 'complete'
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
  const isRestDay = workout.focus === 'Rest';

  const cardContent = (
     <Card className="text-center transition-all hover:shadow-lg hover:-translate-y-1">
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Day {day}</CardTitle>
                {isRestDay ? <CheckCircle className="h-6 w-6 text-green-500" /> : <DayProgressIndicator progress={progress} />}
            </div>
            <CardDescription>{workout.focus}</CardDescription>
        </CardHeader>
        <CardContent>
             {isRestDay ? (
                <p className="text-muted-foreground text-sm">Take a well-deserved break.</p>
             ) : (
                <p className="text-muted-foreground text-sm">{workout.exercises.length} exercises</p>
             )}
        </CardContent>
    </Card>
  );

  if (isRestDay) {
      return <div>{cardContent}</div>;
  }
  
  if (isComplete) {
    return <div className="cursor-not-allowed opacity-60">{cardContent}</div>;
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

    const days = Array.from({ length: 60 }, (_, i) => i + 1);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-4xl">Your Continuous Plan</h1>
                <p className="text-muted-foreground">
                    A personalized plan that cycles to keep you getting stronger. Click a day to see your workout.
                </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {days.map(day => (
                    <DayCard key={day} day={day} user={user} />
                ))}
            </div>
        </div>
    );
}
