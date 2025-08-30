
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  generateWorkout,
  type GenerateWorkoutInput,
  type GenerateWorkoutOutput,
} from "@/ai/flows/workout-flow";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Bot, Loader2, Sparkles, AlertCircle, Lock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useUserSession } from "@/hooks/use-user-session";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";

const equipmentItems = [
    { id: 'bodyweight', label: 'Bodyweight' },
    { id: 'dumbbells', label: 'Dumbbells' },
    { id: 'resistance-bands', label: 'Resistance Bands' },
    { id: 'kettlebells', label: 'Kettlebells' },
] as const;

const formSchema = z.object({
    fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
    goal: z.enum(['strength', 'hypertrophy', 'endurance', 'fat-loss']),
    duration: z.enum(['15', '30', '45', '60']),
    gender: z.enum(['boy', 'girl']),
    equipment: z.array(z.string()).refine((value) => value.some((item) => item), {
        message: "You have to select at least one item.",
    }),
});

export default function AiTrainerPage() {
  const [workout, setWorkout] = useState<GenerateWorkoutOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, loading, updateUserSession } = useUserSession();
  const router = useRouter();

  const form = useForm<GenerateWorkoutInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessLevel: "beginner",
      goal: "strength",
      duration: "30",
      gender: "boy",
      equipment: ["bodyweight"],
    },
  });

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      form.reset({
        fitnessLevel: "beginner",
        goal: "strength",
        duration: "30",
        gender: user.gender || "boy",
        equipment: user.equipment || ["bodyweight"],
      });
    }
  }, [user, form]);


  async function onSubmit(values: GenerateWorkoutInput) {
    setIsLoading(true);
    setError(null);
    setWorkout(null);
    try {
      updateUserSession({ gender: values.gender, equipment: values.equipment });
      const result = await generateWorkout(values);
      setWorkout(result);
    } catch (e) {
      console.error(e);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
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
    // This is a fallback while the redirect from useEffect is happening.
    // It prevents rendering the main component before the user is loaded.
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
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
                        You need a premium subscription to access the AI Personal Trainer.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Unlock personalized workout plans, track your progress, and get the best results with HomeFit Premium.</p>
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
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            AI Personal Trainer
          </CardTitle>
          <CardDescription>
            Get a personalized workout plan generated by AI based on your
            fitness goals.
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
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your fitness level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">
                          Intermediate
                        </SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="goal"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Primary Goal</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-4"
                        disabled={isLoading}
                      >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="strength" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Build Strength
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="hypertrophy" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Build Muscle (Hypertrophy)
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="endurance" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Improve Endurance
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="fat-loss" />
                          </FormControl>
                          <FormLabel className="font-normal">
                            Fat Loss
                          </FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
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
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select workout duration" />
                        </Trigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
                <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem className="space-y-3">
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                            <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex items-center gap-6"
                            disabled={isLoading}
                            >
                            <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="boy" />
                                </FormControl>
                                <FormLabel className="font-normal">Male</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                <RadioGroupItem value="girl" />
                                </FormControl>
                                <FormLabel className="font-normal">Female</FormLabel>
                            </FormItem>
                            </RadioGroup>
                        </FormControl>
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
                            <FormLabel>What equipment do you have?</FormLabel>
                            <FormDescription>
                                Select all that apply. Your workout will be tailored based on your selection.
                            </FormDescription>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                        {equipmentItems.map((item) => (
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
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                (field.value || [])?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                        disabled={isLoading}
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

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Your Workout...
                  </>
                ) : (
                   <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Workout
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      {error && (
        <Card className="mt-6 border-destructive">
          <CardHeader className="flex-row items-center gap-2">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}
      {workout && !isLoading && (
        <Card className="mt-6 animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{workout.workoutTitle}</CardTitle>
            <CardDescription>{workout.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-2 font-headline">Warm-up</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {workout.warmup.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
            <Separator />
            <div>
              <h3 className="font-bold text-lg mb-4 font-headline">Workout</h3>
              <div className="space-y-4">
                {workout.exercises.map((ex, index) => (
                  <div key={index} className="p-4 border rounded-lg bg-secondary/50">
                    <p className="font-bold">{ex.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {ex.sets} sets x {ex.reps} reps | {ex.rest} rest
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <Separator />
            <div>
              <h3 className="font-bold text-lg mb-2 font-headline">Cool-down</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {workout.cooldown.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

    