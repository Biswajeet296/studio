
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { getPersonalizedWorkout } from "@/ai/flows/get-personalized-workout";
import { PersonalizedWorkoutInput } from "@/ai/schemas/personalized-workout-schemas";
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
import { Loader2, Sparkles, Gem } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  fitnessGoal: z.string().min(1, "Fitness goal is required."),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
  weeklyFrequency: z.coerce.number().min(1).max(7),
  dietaryPreference: z.string().min(1, "Dietary preference is required."),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AITrainerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ workout: string; diet: string } | null>(null);
  const { toast } = useToast();
  const { user, loading: userLoading, isAdmin } = useUserSession();
  const router = useRouter();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoal: "Build muscle",
      experienceLevel: "beginner",
      weeklyFrequency: 3,
      dietaryPreference: "Balanced",
      notes: "",
    },
  });

  async function onSubmit(values: FormData) {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Access Denied",
            description: "You must be logged in to use the AI Trainer.",
        });
        return;
    }
     if (user.subscription !== 'premium' && !isAdmin) {
        toast({
            variant: "destructive",
            title: "Premium Feature",
            description: "You must have a Premium subscription to use the AI Trainer.",
        });
        router.push('/subscription');
        return;
    }


    setIsLoading(true);
    setResult(null);

    const input: PersonalizedWorkoutInput = {
      ...values,
      gender: user.gender || 'not specified',
    };

    try {
      const response = await getPersonalizedWorkout(input);
      setResult(response);
    } catch (error) {
      console.error("Error getting personalized workout:", error);
      toast({
        variant: "destructive",
        title: "An unexpected error occurred.",
        description: "Could not generate your workout plan. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  if (userLoading) {
    return <div className="flex justify-center items-center h-full"><Loader2 className="h-16 w-16 animate-spin text-primary" /></div>;
  }
  
  if (!user) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-center">
              <Sparkles className="w-16 h-16 text-primary mb-4" />
              <h1 className="text-3xl font-bold mb-2">Access AI Trainer</h1>
              <p className="text-muted-foreground">Please log in to get your personalized workout plan.</p>
              <Button onClick={() => router.push('/login')} className="mt-4">Go to Login</Button>
          </div>
      )
  }

  if (user.subscription !== 'premium' && !isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <Gem className="w-16 h-16 text-primary mb-4" />
        <h1 className="text-3xl font-bold mb-2">Upgrade to Premium</h1>
        <p className="text-muted-foreground max-w-md">
          The AI Trainer is a premium feature. Please upgrade your plan to get personalized workout and diet suggestions.
        </p>
        <Button onClick={() => router.push('/subscription')} className="mt-4">
          View Subscription Plans
        </Button>
      </div>
    );
  }


  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Trainer
          </CardTitle>
          <CardDescription>
            Get a personalized workout and diet plan tailored just for you by our AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fitnessGoal"
                render={({ field }) => (
                    <FormItem>
                      <FormLabel>Primary Fitness Goal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your fitness goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Build muscle">Build muscle</SelectItem>
                            <SelectItem value="Lose weight">Lose weight</SelectItem>
                            <SelectItem value="Improve cardio">Improve cardio</SelectItem>
                            <SelectItem value="Increase flexibility">Increase flexibility</SelectItem>
                            <SelectItem value="General fitness">General fitness</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        What is the main goal you want to achieve?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <FormField
                  control={form.control}
                  name="experienceLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Experience Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your experience" />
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
                  name="weeklyFrequency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Workouts per week</FormLabel>
                      <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={String(field.value)}>
                         <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="1">1</SelectItem>
                            <SelectItem value="2">2</SelectItem>
                            <SelectItem value="3">3</SelectItem>
                            <SelectItem value="4">4</SelectItem>
                            <SelectItem value="5">5</SelectItem>
                            <SelectItem value="6">6</SelectItem>
                            <SelectItem value="7">7</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="dietaryPreference"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dietary Preference</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your dietary preference" />
                          </Trigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Balanced">Balanced</SelectItem>
                            <SelectItem value="Low-carb">Low-carb</SelectItem>
                            <SelectItem value="High-protein">High-protein</SelectItem>
                            <SelectItem value="Vegan">Vegan</SelectItem>
                            <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                            <SelectItem value="Gluten-Free">Gluten-Free</SelectItem>
                        </SelectContent>
                      </Select>
                     <FormDescription>
                      Any dietary needs or preferences?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., I have a knee injury, I prefer shorter workouts..." {...field} />
                    </FormControl>
                    <FormDescription>
                      Anything else the AI should know to personalize your plan?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating your plan...
                  </>
                ) : (
                  "Get My Plan"
                )}
              </Button>
            </form>
          </Form>

          {result && (
            <div className="mt-8 space-y-6">
                <Alert>
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle className="font-headline">Your Personalized Plan</AlertTitle>
                    <AlertDescription className="prose prose-sm dark:prose-invert max-w-full">
                        <div dangerouslySetInnerHTML={{ __html: result.workout }}/>
                    </AlertDescription>
                </Alert>
                 <Alert>
                    <Sparkles className="h-4 w-4" />
                    <AlertTitle className="font-headline">Your Diet Suggestions</AlertTitle>
                    <AlertDescription className="prose prose-sm dark:prose-invert max-w-full">
                        <div dangerouslySetInnerHTML={{ __html: result.diet }}/>
                    </AlertDescription>
                </Alert>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
