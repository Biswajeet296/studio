
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { generatePlanForDay } from "@/lib/plan";
import { defaultPlanMedia } from "@/lib/plan-media";
import { useEffect, useState } from "react";
import { Loader2, CheckCircle, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function DayProgressIndicator({ progress }: { progress: number }) {
  if (progress >= 100) {
    return <CheckCircle className="h-8 w-8 text-green-500" />;
  }
  return (
    <div className="relative h-12 w-12">
      <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-white/30" strokeWidth="3"></circle>
        <circle
          cx="18" cy="18" r="16" fill="none"
          className="stroke-current text-white"
          strokeWidth="3"
          strokeDasharray={`${progress}, 100`}
          strokeLinecap="round"
          transform="rotate(-90 18 18)"
        ></circle>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-white">{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

function DayCard({ day, user, planMedia }: { day: number; user: any; planMedia: string[] }) {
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
    <Card className={cn(
      "text-center transition-all relative overflow-hidden group aspect-[4/5] flex flex-col justify-between",
      isComplete ? "opacity-80" : "hover:scale-105 hover:shadow-lg"
    )}>
        <Image 
            src={planMedia[day-1] || defaultPlanMedia[day-1]}
            alt={`Workout day ${day}`}
            fill
            className="object-cover transition-transform group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />

        <div className="relative z-10 flex flex-col justify-between h-full p-4 text-white">
            <div className="flex justify-between items-start">
                <div className="text-left">
                    <CardTitle className="text-2xl">Day {day}</CardTitle>
                    <CardDescription className="text-white/80">{workout.focus}</CardDescription>
                </div>
                <div className="flex-shrink-0">
                    {isRestDay ? <CheckCircle className="h-8 w-8 text-green-400" /> : <DayProgressIndicator progress={progress} />}
                </div>
            </div>
             <div className="text-center">
                {isComplete ? (
                    <Button variant="secondary" disabled className="w-full">
                       {isRestDay ? 'Rest Day' : 'Completed'}
                    </Button>
                ) : (
                    <Button className="w-full">Start Workout</Button>
                )}
            </div>
        </div>
    </Card>
  );

  if (isComplete) {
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
    const [planMedia, setPlanMedia] = useState<string[]>([]);

    useEffect(() => {
        try {
            const storedMedia = localStorage.getItem('planMedia');
            setPlanMedia(storedMedia ? JSON.parse(storedMedia) : defaultPlanMedia);
        } catch (error) {
            console.error("Failed to load plan media, using defaults.", error);
            setPlanMedia(defaultPlanMedia);
        }
    }, []);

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
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {days.map(day => (
                    <DayCard key={day} day={day} user={user} planMedia={planMedia} />
                ))}
            </div>
        </div>
    );
}
