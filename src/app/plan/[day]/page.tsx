
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { generatePlanForDay, type DailyWorkout } from "@/lib/plan";
import type { Exercise } from "@/lib/types";
import { exercises as allExercises } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft, Check, Dumbbell } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { titleToSlug } from "@/lib/utils";

export default function DailyWorkoutPage() {
  const { user } = useUserSession();
  const router = useRouter();
  const params = useParams();
  const day = parseInt(params.day as string, 10);
  const { toast } = useToast();

  const [workout, setWorkout] = useState<DailyWorkout | null>(null);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  useEffect(() => {
    if (user && day > 0 && day <= 30) {
      setWorkout(generatePlanForDay(day, user));
      
      try {
        const storedProgress = localStorage.getItem(`plan_day_${day}_progress`);
        if (storedProgress) {
          setCompletedExercises(JSON.parse(storedProgress));
        }
      } catch (error) {
        console.error("Failed to load progress from localStorage", error);
      }
    }
  }, [user, day]);
  
  const handleToggleExercise = (exerciseName: string, isCompleted: boolean) => {
    setCompletedExercises(prev => {
        const newCompleted = isCompleted
            ? [...prev, exerciseName]
            : prev.filter(name => name !== exerciseName);
        
        try {
            localStorage.setItem(`plan_day_${day}_progress`, JSON.stringify(newCompleted));
        } catch (error) {
            console.error("Failed to save progress to localStorage", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Could not save your progress.",
            });
        }
        return newCompleted;
    });
  }
  
  const getExerciseDetails = (name: string): Exercise | undefined => {
      return allExercises.find(ex => ex.name === name);
  }
  
  const handleFinishDay = () => {
    toast({
        title: `Day ${day} Complete!`,
        description: "Great job! Your progress has been saved.",
    });
    router.push('/plan');
  }

  if (!user || !workout) {
    return null; // Or a loading state
  }

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
        <Button variant="outline" asChild>
            <Link href="/plan"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Plan</Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-4xl">Day {day}: {workout.focus}</CardTitle>
          <CardDescription>
            Complete all exercises for today. Check them off as you go.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {workout.exercises.map((ex) => {
            const details = getExerciseDetails(ex.name);
            return (
              <Card key={ex.name} className="flex items-center p-4 gap-4">
                <Checkbox 
                  id={ex.name}
                  checked={completedExercises.includes(ex.name)}
                  onCheckedChange={(checked) => handleToggleExercise(ex.name, !!checked)}
                  className="h-6 w-6"
                />
                <div className="flex-grow">
                    <label htmlFor={ex.name} className="font-bold text-lg">{ex.name}</label>
                    <p className="text-muted-foreground">
                        {ex.sets} sets of {ex.reps || `${ex.duration}s`}
                    </p>
                </div>
                {details && (
                    <Button variant="ghost" size="sm" asChild>
                        <Link href={`/workouts/${titleToSlug(details.name)}`}>
                            <Dumbbell className="mr-2 h-4 w-4" />
                            View
                        </Link>
                    </Button>
                )}
              </Card>
            )
          })}
        </CardContent>
      </Card>
       <Button onClick={handleFinishDay} size="lg" className="w-full">
            <Check className="mr-2 h-5 w-5"/> Mark Day as Complete
      </Button>
    </div>
  );
}
