
"use client";

import { useState, useMemo } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getWorkoutSuggestion } from "./actions";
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
import { Bot, Loader2, Sparkles, Utensils, Crown } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";
import Link from "next/link";
import { marked } from "marked";

const formSchema = z.object({
  fitnessGoals: z.enum(["weight-loss", "muscle-gain", "endurance", "general-fitness"]),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
  availableEquipment: z.enum(["bodyweight", "dumbbells", "resistance-bands", "full-gym"]),
});

type FormValues = z.infer<typeof formSchema>;

const goalOptions = [
    { value: "weight-loss", label: "Weight Loss" },
    { value: "muscle-gain", label: "Muscle Gain" },
    { value: "endurance", label: "Improve Endurance" },
    { value: "general-fitness", label: "General Fitness" },
];

const equipmentOptions = [
    { value: "bodyweight", label: "Bodyweight Only" },
    { value: "dumbbells", label: "Dumbbells" },
    { value: "resistance-bands", label: "Resistance Bands" },
    { value: "full-gym", label: "Full Gym Access" },
];


export default function AiCoachPage() {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [dietPlan, setDietPlan] = useState<string | null>(null);
  const [audio, setAudio] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { user, isAdmin, loading } = useUserSession();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoals: "general-fitness",
      experienceLevel: "beginner",
      availableEquipment: "bodyweight",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    if (!user?.gender) {
        setError("Please select a gender from the user menu in the header first.");
        return;
    }
    setIsLoading(true);
    setSuggestion(null);
    setDietPlan(null);
    setAudio(null);
    setError(null);
    
    const input = {
        ...data,
        gender: user.gender,
    };
    
    const result = await getWorkoutSuggestion(input);
    setIsLoading(false);

    if (result.success) {
      setSuggestion(result.suggestion);
      setDietPlan(result.dietPlan);
      setAudio(result.audio);
    } else {
      setError(result.error);
    }
  };

  const hasPremiumAccess = isAdmin || user?.subscription === 'premium';
  
  const parsedSuggestion = useMemo(() => {
    if (!suggestion) return null;
    return marked(suggestion);
  }, [suggestion]);


  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!hasPremiumAccess) {
    return (
      <div className="container mx-auto max-w-2xl">
        <Card className="text-center">
            <CardHeader>
                <div className="flex justify-center mb-4">
                    <Crown className="w-16 h-16 text-accent" />
                </div>
                <CardTitle className="font-headline text-3xl">Premium Feature</CardTitle>
                <CardDescription>
                The AI-powered coach is available exclusively for our premium members.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p>Upgrade your plan to get personalized workout and diet suggestions tailored just for you.</p>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full">
                    <Link href="/subscription">View Subscription Plans</Link>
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
            AI-Powered Workout Coach
          </CardTitle>
          <CardDescription>
            Tell us about yourself, and our AI will create a personalized
            workout and diet plan just for you.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="fitnessGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your fitness goals?</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your fitness goal" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {goalOptions.map(option => (
                            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="experienceLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What is your experience level?</FormLabel>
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
                name="availableEquipment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What equipment do you have?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select your available equipment" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {equipmentOptions.map(option => (
                                <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading || !user} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                   <Sparkles className="mr-2 h-4 w-4" />
                    Generate Plan
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {(suggestion || dietPlan) && (
        <Card className="mt-8">
          {suggestion && (
             <CardHeader>
                <CardTitle className="font-headline text-2xl">Your Personalized Workout</CardTitle>
            </CardHeader>
          )}
          <CardContent className="space-y-4 pt-6">
            {audio && (
              <audio controls autoPlay className="w-full">
                <source src={audio} type="audio/wav" />
                Your browser does not support the audio element.
              </audio>
            )}
            {parsedSuggestion && <div className="prose prose-blue max-w-none" dangerouslySetInnerHTML={{ __html: parsedSuggestion as string }} />}
          </CardContent>
          {dietPlan && (
            <>
            <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Utensils className="h-7 w-7 text-primary" />
                    Your Personalized Diet Plan
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-lg leading-relaxed">{dietPlan}</p>
            </CardContent>
            </>
          )}
        </Card>
      )}

      {error && (
        <Card className="mt-8 border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">An Error Occurred</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
