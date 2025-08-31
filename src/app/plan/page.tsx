
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { generatePlanForDay } from "@/lib/plan";
import { useEffect, useState, useMemo, useCallback } from "react";
import { Loader2, CheckCircle, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { differenceInCalendarDays, parseISO } from "date-fns";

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

function DayCard({ day, user, onProgressUpdate, isLocked, isToday }: { day: number; user: any, onProgressUpdate: (day: number, progress: number) => void, isLocked: boolean, isToday: boolean }) {
  const [progress, setProgress] = useState(0);
  const workout = useMemo(() => generatePlanForDay(day, user), [day, user]);

  useEffect(() => {
    let progressPercentage = 0;
    if (workout.focus === 'Rest') {
      progressPercentage = 100;
    } else {
      try {
        const storedProgress = localStorage.getItem(`plan_day_${day}_progress`);
        const completedExercises = storedProgress ? JSON.parse(storedProgress) : [];
        if (workout.exercises.length > 0) {
          progressPercentage = (completedExercises.length / workout.exercises.length) * 100;
        } else {
          progressPercentage = 100; 
        }
      } catch (error) {
        console.error("Failed to calculate progress", error);
        progressPercentage = 0;
      }
    }
    const finalProgress = Math.min(100, progressPercentage);
    setProgress(finalProgress);
    onProgressUpdate(day, finalProgress);
  }, [day, user, workout, onProgressUpdate]);
  
  const isRestDay = workout.focus === 'Rest';
  const isComplete = progress >= 100;

  const cardContent = (
     <Card className={cn(
        "text-center transition-all h-full flex flex-col",
        !isComplete && !isLocked && "hover:shadow-lg hover:-translate-y-1",
        isComplete && !isToday && "bg-card/60 opacity-70",
        isLocked && "bg-muted/50 opacity-50 cursor-not-allowed",
        isToday && !isComplete && "border-2 border-primary"
      )}>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Day {day}</CardTitle>
                {isLocked ? <Lock className="h-6 w-6 text-muted-foreground" /> : <DayProgressIndicator progress={progress} />}
            </div>
            <CardDescription>{workout.focus}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
             {isRestDay ? (
                <p className="text-muted-foreground text-sm">Take a well-deserved break.</p>
             ) : (
                <p className="text-muted-foreground text-sm">{workout.exercises.length} exercises</p>
             )}
        </CardContent>
    </Card>
  );
  
  if (isLocked || isRestDay || (isComplete && !isToday)) {
      return <div>{cardContent}</div>;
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
    const [page, setPage] = useState(0);
    const [progressMap, setProgressMap] = useState<Record<number, number>>({});

    const startDay = useMemo(() => page * 30 + 1, [page]);
    const days = useMemo(() => Array.from({ length: 30 }, (_, i) => startDay + i), [startDay]);
    const endDay = startDay + 29;

    const handleProgressUpdate = useCallback((day: number, progress: number) => {
        setProgressMap(prev => {
            if (prev[day] === progress) return prev;
            return { ...prev, [day]: progress };
        });
    }, []);

    const daysUnlocked = useMemo(() => {
        if (!user?.planStartDate) return 0;
        try {
            const startDate = parseISO(user.planStartDate);
            const today = new Date();
            // Add 1 because difference is 0 on the first day
            return differenceInCalendarDays(today, startDate) + 1;
        } catch (e) {
            console.error("Error parsing plan start date", e);
            return 0;
        }
    }, [user?.planStartDate]);


    const canGoToNextPage = useMemo(() => {
        // All days in the current page must be 100% complete
        return days.every(day => (progressMap[day] ?? 0) >= 100);
    }, [days, progressMap]);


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
    
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-4xl">Your Continuous Plan</h1>
                 <p className="text-muted-foreground">
                    Showing Days {startDay} - {endDay}. A new day unlocks at midnight!
                </p>
            </div>
            
            <div className="flex justify-between items-center">
                <Button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>
                    <ArrowLeft className="mr-2 h-4 w-4"/> Previous 30 Days
                </Button>
                <Button onClick={() => setPage(p => p + 1)} disabled={!canGoToNextPage}>
                    Next 30 Days <ArrowRight className="ml-2 h-4 w-4"/>
                </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {days.map(day => {
                    const isLocked = day > daysUnlocked;
                    const isToday = day === daysUnlocked;
                    return (
                        <DayCard 
                            key={day} 
                            day={day} 
                            user={user} 
                            onProgressUpdate={handleProgressUpdate}
                            isLocked={isLocked}
                            isToday={isToday}
                        />
                    )
                })}
            </div>
        </div>
    );
}
