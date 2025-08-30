
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getPersonalizedWorkout } from "@/ai/flows/get-personalized-workout";
import type { PersonalizedWorkoutInput, PersonalizedWorkoutOutput } from "@/ai/schema/personalized-workout-schema";
import { PersonalizedWorkoutInputSchema } from "@/ai/schema/personalized-workout-schema";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Bot, Loader2 } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Rocket } from "lucide-react";

export default function AiTrainerPage() {
  const { user, loading: userLoading } = useUserSession();
  const [isLoading, setIsLoading] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState<PersonalizedWorkoutOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<PersonalizedWorkoutInput>({
    resolver: zodResolver(PersonalizedWorkoutInputSchema),
    defaultValues: {
      goal: "build_muscle",
      experience: "beginner",
      workoutsPerWeek: 3,
      diet: "balanced",
      notes: "",
    },
  });

  const onSubmit = async (data: PersonalizedWorkoutInput) => {
    setIsLoading(true);
    setWorkoutPlan(null);
    try {
      const result = await getPersonalizedWorkout(data);
      setWorkoutPlan(result);
    } catch (error) {
      console.error("Error getting personalized workout:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate your personalized workout. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (userLoading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!user) {
    return (
       <div className="flex flex-col items-center justify-center h-full text-center">
        <Bot className="w-16 h-16 text-primary mb-4" />
        <h1 className="text-3xl font-bold mb-2">Access AI Trainer</h1>
        <p className="text-muted-foreground mb-4">You need to be logged in to get your personalized workout plan.</p>
        <Button asChild>
            <Link href="/login">Login to Continue</Link>
        </Button>
      </div>
    )
  }
  
  if (user.plan === 'basic') {
      return (
         <div className="flex flex-col items-center justify-center h-full text-center">
            <Alert className="max-w-md">
                <Rocket className="h-4 w-4" />
                <AlertTitle className="font-headline">Upgrade to Premium!</AlertTitle>
                <AlertDescription className="flex flex-col items-center gap-4">
                    <p>The AI Trainer is a premium feature. Upgrade your plan to get personalized workouts and diet suggestions.</p>
                    <Button asChild>
                        <Link href="/subscription">Upgrade Now</Link>
                    </Button>
                </AlertDescription>
            </Alert>
        </div>
      )
  }


  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
            AI Trainer
          </CardTitle>
          <CardDescription>
            Get a personalized workout and diet plan tailored to your needs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <FormField
                control={form.control}
                name="goal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Fitness Goal</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your goal" />
                        </Trigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="build_muscle">Build Muscle</SelectItem>
                        <SelectItem value="lose_weight">Lose Weight</SelectItem>
                        <SelectItem value="improve_endurance">Improve Endurance</SelectItem>
                        <SelectItem value="increase_flexibility">Increase Flexibility</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your experience level" />
                        </Trigger>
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
                name="workoutsPerWeek"
                render={({ field }) => (
                   <FormItem>
                    <FormLabel>Workouts per week</FormLabel>
                     <Select onValueChange={(val) => field.onChange(Number(val))} defaultValue={String(field.value)}>
                       <FormControl>
                         <SelectTrigger>
                           <SelectValue placeholder="Select how many days you can train" />
                         </Trigger>
                       </FormControl>
                       <SelectContent>
                         {[...Array(7)].map((_, i) => (
                          <SelectItem key={i+1} value={String(i+1)}>{i+1} day{i > 0 ? 's' : ''}</SelectItem>
                         ))}
                       </SelectContent>
                     </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="diet"
                render={({ field }) => (
                   <FormItem>
                    <FormLabel>Dietary Preference</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                       <FormControl>
                         <SelectTrigger>
                           <SelectValue placeholder="Select your diet type" />
                         </Trigger>
                       </FormControl>
                       <SelectContent>
                          <SelectItem value="balanced">Balanced</SelectItem>
                          <SelectItem value="low_carb">Low-Carb</SelectItem>
                          <SelectItem value="low_fat">Low-Fat</SelectItem>
                          <SelectItem value="high_protein">High-Protein</SelectItem>
                          <SelectItem value="vegetarian">Vegetarian</SelectItem>
                          <SelectItem value="vegan">Vegan</SelectItem>
                       </SelectContent>
                     </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Any injuries, preferences, or things the AI should know?"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      This helps the AI create a more personalized plan.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Get My Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card className="mt-8">
          <CardContent className="p-6 flex flex-col items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Generating your personalized plan...</p>
          </CardContent>
        </Card>
      )}

      {workoutPlan && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Personalized Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-headline text-xl mb-2">Workout Plan</h3>
              <div className="prose prose-sm max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: workoutPlan.workoutPlan }} />
            </div>
            <div>
              <h3 className="font-headline text-xl mb-2">Dietary Suggestions</h3>
              <div className="prose prose-sm max-w-none dark:prose-invert" dangerouslySetInnerHTML={{ __html: workoutPlan.dietSuggestions }} />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
