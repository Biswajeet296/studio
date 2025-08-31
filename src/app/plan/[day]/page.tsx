
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { generatePlanForDay, type DailyWorkout } from "@/lib/plan";
import type { Exercise } from "@/lib/types";
import { exercises as allExercises } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Check, Dumbbell, ArrowRight, PartyPopper } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { titleToSlug } from "@/lib/utils";
import Image from "next/image";

export default function DailyWorkoutPage() {
  const { user } = useUserSession();
  const router = useRouter();
  const params = useParams();
  const day = parseInt(params.day as string, 10);
  const { toast } = useToast();

  const [workout, setWorkout] = useState<DailyWorkout | null>(null);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exercises, setExercises] = useState<Exercise[]>([]);


  useEffect(() => {
    // Load exercises from localStorage, with a fallback to default data
    let loadedExercises: Exercise[] = [];
    try {
      const fromStorage = localStorage.getItem('exercises');
      loadedExercises = fromStorage ? JSON.parse(fromStorage) : allExercises;
    } catch (e) {
      console.error("Could not parse exercises from localStorage, using defaults.", e);
      loadedExercises = allExercises;
    }
    setExercises(loadedExercises);
  }, []);

  useEffect(() => {
    if (user && day > 0 && day <= 30 && exercises.length > 0) {
      const dailyWorkout = generatePlanForDay(day, user);
      setWorkout(dailyWorkout);
      
      try {
        const storedProgress = localStorage.getItem(`plan_day_${day}_progress`);
        const completed = storedProgress ? JSON.parse(storedProgress) : [];
        setCompletedExercises(completed);
        
        const firstUncompletedIndex = dailyWorkout.exercises.findIndex(ex => !completed.includes(ex.name));
        setCurrentExerciseIndex(firstUncompletedIndex === -1 ? dailyWorkout.exercises.length : firstUncompletedIndex);

      } catch (error) {
        console.error("Failed to load progress from localStorage", error);
      }
    }
  }, [user, day, exercises]);
  
  const handleCompleteExercise = () => {
    if (!workout) return;
    
    const currentExercise = workout.exercises[currentExerciseIndex];

    const newCompleted = [...completedExercises, currentExercise.name];
    setCompletedExercises(newCompleted);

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

    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    } else {
        handleFinishDay();
    }
  }
  
  const getExerciseDetails = (name: string): Exercise | undefined => {
      // Use the state which holds exercises from localStorage
      return exercises.find(ex => ex.name === name);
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

  const isFinished = currentExerciseIndex >= workout.exercises.length;
  const currentExercise = isFinished ? null : workout.exercises[currentExerciseIndex];
  const details = currentExercise ? getExerciseDetails(currentExercise.name) : null;
  const progressPercentage = (completedExercises.length / workout.exercises.length) * 100;

  return (
    <div className="container mx-auto max-w-2xl space-y-8">
        <div className="flex items-center justify-between">
            <Button variant="outline" asChild>
                <Link href="/plan"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Plan</Link>
            </Button>
             <div className="text-sm font-medium text-muted-foreground">
                {completedExercises.length} / {workout.exercises.length} Completed
            </div>
        </div>

      <Progress value={progressPercentage} className="w-full" />
      
      <Card className="min-h-[400px] flex flex-col justify-between">
        {isFinished ? (
            <div className="flex flex-col items-center justify-center text-center h-full p-6">
                <PartyPopper className="w-24 h-24 text-primary mb-6" />
                <CardTitle className="font-headline text-4xl">Workout Complete!</CardTitle>
                <CardDescription className="mt-2">
                    You have completed all exercises for Day {day}. Amazing work!
                </CardDescription>
                <Button onClick={() => router.push('/plan')} className="mt-8">
                    <Check className="mr-2 h-4 w-4" />
                    Return to Plan
                </Button>
          </div>
        ) : (
            <>
            <CardHeader>
                <CardTitle className="font-headline text-4xl">{currentExercise?.name}</CardTitle>
                <CardDescription>
                    Exercise {currentExerciseIndex + 1} of {workout.exercises.length}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
                 {details?.media && (
                    <div className="relative aspect-video w-full mb-4 rounded-lg overflow-hidden">
                        {details.media.type === 'video' ? (
                             <video
                                src={details.media.url}
                                key={details.media.url}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                                data-ai-hint={details.media.aiHint}
                            />
                        ) : (
                            <Image
                                src={details.media.url}
                                alt={details.name}
                                fill
                                className="object-cover"
                                data-ai-hint={details.media.aiHint}
                            />
                        )}
                    </div>
                )}
                 <div className="text-6xl font-bold text-primary">
                    {currentExercise?.reps ? currentExercise.reps : `${currentExercise?.duration}s`}
                </div>
                <div className="text-xl text-muted-foreground">
                    {currentExercise?.sets} sets
                </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-4">
                {details && (
                    <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                        <Link href={`/workouts/${titleToSlug(details.name)}`}>
                            <Dumbbell className="mr-2 h-4 w-4" />
                            View Instructions
                        </Link>
                    </Button>
                )}
                <Button onClick={handleCompleteExercise} size="lg" className="w-full sm:flex-1">
                    {currentExerciseIndex === workout.exercises.length - 1 ? 'Finish Workout' : 'Next Exercise'}
                    <ArrowRight className="ml-2 h-5 w-5"/>
                </Button>
            </CardFooter>
            </>
        )}
      </Card>
    </div>
  );
}
