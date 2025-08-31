

"use client";

import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { exercises as defaultExercises } from "@/lib/data";
import type { Exercise } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Timer, Play, Pause, RefreshCw, Check, Repeat } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { slugToTitle } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import Image from "next/image";


export default function ExercisePage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState(true);

  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  const tickSoundRef = useRef<HTMLAudioElement>(null);
  const finishSoundRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (params.slug) {
        const exerciseName = slugToTitle(params.slug as string);
        let exercises: Exercise[] = [];
        try {
          const fromStorage = localStorage.getItem('exercises');
          exercises = fromStorage ? JSON.parse(fromStorage) : defaultExercises;
        } catch (e) {
          console.error("Could not parse exercises from localStorage, using defaults.", e);
          exercises = defaultExercises;
        }

        const foundExercise = exercises.find(
            (ex) => ex.name.toLowerCase() === exerciseName.toLowerCase()
        );
        setExercise(foundExercise || null);
        if (foundExercise?.type === 'timed') {
            setTimeLeft(foundExercise.duration || 30);
        }
        setLoading(false);
    }
  }, [params.slug]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (!exercise || exercise.type !== 'timed') return;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
        setIsActive(false);
        finishSoundRef.current?.play().catch(e => console.error("Error playing finish sound:", e));
    }
    
    if(isActive && timeLeft > 0 && timeLeft <= 3) {
        tickSoundRef.current?.play().catch(e => console.error("Error playing tick sound:", e));
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, timeLeft, exercise]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if(exercise && exercise.type === 'timed') {
      setTimeLeft(exercise.duration || 30);
    }
  };
  
  const handleFinishWorkout = () => {
      if (!exercise) return;
      
      try {
        const storedCompleted = localStorage.getItem("completedExercises");
        const completed = storedCompleted ? JSON.parse(storedCompleted) : [];
        if (!completed.includes(exercise.name)) {
            completed.push(exercise.name);
            localStorage.setItem("completedExercises", JSON.stringify(completed));
        }
        
        toast({
            title: "Workout Complete!",
            description: `${exercise.name} has been marked as complete.`,
        });

        router.push("/workouts");

      } catch (error) {
          console.error("Failed to update completed exercises", error);
          toast({
              variant: "destructive",
              title: "Error",
              description: "Could not save your progress.",
          });
      }
  }

  if (loading) {
    return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
    );
  }

  if (!exercise) {
    return <div className="text-center py-10">Exercise not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-4xl">
        {exercise.type === 'timed' && (
            <>
                <audio ref={tickSoundRef} src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg" preload="auto" />
                <audio ref={finishSoundRef} src="https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg" preload="auto" />
            </>
        )}
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-4xl text-center mb-4">{exercise.name}</CardTitle>
                {exercise.media.type === 'video' ? (
                    <video
                        src={exercise.media.url}
                        key={exercise.media.url}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="aspect-video w-full rounded-lg"
                        data-ai-hint={exercise.media.aiHint}
                    />
                ) : (
                    <div className="relative aspect-video w-full mb-4 rounded-lg overflow-hidden">
                        <Image
                            src={exercise.media.url}
                            alt={exercise.name}
                            fill
                            className="object-cover"
                            data-ai-hint={exercise.media.aiHint}
                        />
                    </div>
                )}
            </CardHeader>
            <CardContent className="space-y-8">
                {exercise.type === 'timed' ? (
                     <Card className="bg-primary/5">
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><Timer />Workout Timer</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-6">
                            <div className="text-8xl font-bold font-mono text-primary">
                                {`${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`}
                            </div>
                            <div className="flex gap-4">
                                <Button onClick={toggleTimer} size="lg">
                                    {isActive ? <Pause className="mr-2"/> : <Play className="mr-2" />}
                                    {isActive ? 'Pause' : 'Start'}
                                </Button>
                                <Button onClick={resetTimer} variant="outline" size="lg">
                                    <RefreshCw className="mr-2"/>
                                    Reset
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="bg-primary/5">
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><Repeat />Target Reps</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-6">
                            <div className="text-8xl font-bold font-mono text-primary">
                                {exercise.reps}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <div>
                    <h3 className="font-headline text-2xl mb-4">Instructions</h3>
                    <ul className="list-decimal list-inside space-y-2 text-muted-foreground bg-card p-4 rounded-md border">
                        {exercise.instructions.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>

                <Button onClick={handleFinishWorkout} size="lg" className="w-full">
                    <Check className="mr-2"/>
                    Finish Workout
                </Button>
            </CardContent>
        </Card>
    </div>
  );
}
