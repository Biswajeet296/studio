
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, Bot, AlertCircle, Lock, Dumbbell } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";
import { generateWorkoutPlan, type WorkoutPlanOutput } from "@/ai/flows/ai-trainer-flow";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { exercises } from "@/lib/data";


const equipmentList = [
  { id: 'bodyweight', label: 'Bodyweight' },
  { id: 'dumbbells', label: 'Dumbbells' },
  { id: 'resistance_bands', label: 'Resistance Bands' },
  { id: 'kettlebells', label: 'Kettlebells' },
  { id: 'pull_up_bar', label: 'Pull-up Bar' },
] as const;


const goalsList = [
    { id: 'build_muscle', label: 'Build Muscle' },
    { id: 'lose_weight', label: 'Lose Weight' },
    { id: 'increase_endurance', label: 'Increase Endurance' },
    { id: 'improve_flexibility', label: 'Improve Flexibility' },
    { id: 'general_fitness', label: 'General Fitness' },
] as const;

const formSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"], {
      required_error: "Please select your fitness level."
  }),
  goals: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one goal.",
  }),
  duration: z.coerce.number().min(15, "Workout duration must be at least 15 minutes.").max(90, "Workout duration cannot exceed 90 minutes."),
  equipment: z.array(z.string()).refine((value) => value.some((item) => item), {
      message: "You have to select at least one piece of equipment."
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function AiTrainerPage() {
  const { user, loading } = useUserSession();
  const router = useRouter();

  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessLevel: "beginner",
      goals: ["general_fitness"],
      duration: 30,
      equipment: ["bodyweight"],
    },
  });
  
  async function onSubmit(data: FormData) {
    setIsGenerating(true);
    setError(null);
    setWorkoutPlan(null);

    try {
        const exerciseNames = exercises.map(ex => ex.name);
        const result = await generateWorkoutPlan({ ...data, allExercises: exerciseNames });
        setWorkoutPlan(result);
    } catch (e) {
        console.error(e);
        setError("Failed to generate workout plan. The model may be overloaded. Please try again in a moment.");
    } finally {
        setIsGenerating(false);
    }
  }
  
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
  
  if (user.plan !== 'premium') {
    return (
        <div className="flex justify-center items-center h-full">
            <Card className="max-w-md mx-auto text-center">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full mb-4 w-fit">
                        <Lock className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline text-2xl">Upgrade to Premium</CardTitle>
                    <CardDescription>
                        You need a premium subscription to access the AI Trainer.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Unlock personalized, AI-powered workout plans to help you reach your fitness goals faster with HomeFit Premium.</p>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" asChild>
                        <Link href="/subscription">
                            <Sparkles className="mr-2 h-4 w-4" />
                            Upgrade Now
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
  }
  
  return (
    <div className="container mx-auto max-w-2xl space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            AI Personal Trainer
          </CardTitle>
          <CardDescription>
            Tell us about your goals and we'll generate a personalized 7-day workout plan for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your current fitness level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="goals"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel>Your Fitness Goals</FormLabel>
                      <FormDescription>
                        Select all that apply.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {goalsList.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="goals"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="equipment"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel>Available Equipment</FormLabel>
                       <FormDescription>
                        Select all the equipment you have access to.
                      </FormDescription>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {equipmentList.map((item) => (
                      <FormField
                        key={item.id}
                        control={form.control}
                        name="equipment"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Workout Duration (minutes)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 30" {...field} />
                      </FormControl>
                      <FormDescription>
                        How long do you want each workout session to be? (15-90 minutes)
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

              <Button type="submit" className="w-full" disabled={isGenerating}>
                {isGenerating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                {isGenerating ? "Generating Your Plan..." : "Generate My Workout Plan"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && (
        <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {workoutPlan && (
        <Card className="animate-in fade-in-50">
            <CardHeader>
                <CardTitle className="font-headline text-3xl">Your 7-Day Workout Plan</CardTitle>
                <CardDescription>{workoutPlan.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" className="w-full space-y-4">
                    {workoutPlan.plan.map((day, index) => (
                        <AccordionItem value={`day-${index + 1}`} key={index}>
                            <AccordionTrigger className="text-xl font-headline bg-card p-4 rounded-lg">
                                Day {index + 1}: {day.dayDescription}
                            </AccordionTrigger>
                            <AccordionContent className="p-4">
                                {day.restDay ? (
                                    <p className="text-muted-foreground italic">Today is a rest day. Focus on recovery and light stretching.</p>
                                ) : (
                                  <div className="space-y-4">
                                    {day.exercises.map((exercise, exIndex) => (
                                        <div key={exIndex} className="p-3 border rounded-md bg-muted/20">
                                            <h4 className="font-semibold text-lg flex items-center gap-2">
                                                <Dumbbell className="h-5 w-5 text-primary" />
                                                {exercise.name}
                                            </h4>
                                            <p className="text-sm text-muted-foreground ml-7">{exercise.description}</p>
                                            <div className="flex gap-4 ml-7 mt-2">
                                                <Badge variant="secondary">Sets: {exercise.sets}</Badge>
                                                <Badge variant="secondary">Reps: {exercise.reps}</Badge>
                                            </div>
                                        </div>
                                    ))}
                                  </div>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
