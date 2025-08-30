
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { useUserSession } from "@/hooks/use-user-session";
import { Bot, Loader2, Sparkles, AlertTriangle, Play } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { marked } from "marked";

const formSchema = z.object({
  fitnessGoals: z.string().min(1, "Please tell us your fitness goals."),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]),
  availableEquipment: z.enum([
    "bodyweight",
    "dumbbells",
    "resistance_bands",
    "barbell",
    "kettlebells",
    "full_gym",
  ]),
});

type FormValues = z.infer<typeof formSchema>;

export default function AiCoachPage() {
  const { user } = useUserSession();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [dietPlan, setDietPlan] = useState<string | null>(null);
  const [audio, setAudio] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoals: "",
      experienceLevel: "beginner",
      availableEquipment: "bodyweight",
    },
  });

  const hasPremiumAccess = user?.subscription === 'premium';

  async function onSubmit(values: FormValues) {
    if (!user?.gender) {
      toast({
        variant: "destructive",
        title: "Gender not set",
        description: "Please select a gender in the header to get a personalized plan."
      });
      return;
    }

    setIsLoading(true);
    setSuggestion(null);
    setDietPlan(null);
    setAudio(null);
    
    const input = {
      ...values,
      gender: user.gender,
    };

    const result = await getWorkoutSuggestion(input);
    setIsLoading(false);

    if (result.success && result.suggestion && result.audio && result.dietPlan) {
      setSuggestion(result.suggestion);
      setDietPlan(result.dietPlan);
      setAudio(result.audio);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error || "Failed to get a suggestion. Please try again.",
      });
    }
  }
  
  if (!user || user.isAdmin) {
    return (
      <div className="container mx-auto max-w-2xl">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="font-headline text-3xl flex items-center justify-center gap-2">
              <AlertTriangle className="h-8 w-8 text-amber-500" />
              Access Denied
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground">
              This feature is available for users with an active subscription.
            </p>
          </CardContent>
           <CardFooter className="flex justify-center">
            <Button asChild>
              <Link href="/subscription">View Subscription Plans</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }
  
  if (!hasPremiumAccess) {
    return (
      <div className="container mx-auto max-w-2xl">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="font-headline text-3xl flex items-center justify-center gap-2">
              <AlertTriangle className="h-8 w-8 text-amber-500" />
              Premium Feature
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground">
              The AI Coach is a premium feature. Please subscribe to unlock personalized workout and diet plans.
            </p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button asChild>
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
            AI Coach
          </CardTitle>
          <CardDescription>
            Get a personalized workout and diet plan generated just for you by our AI.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="fitnessGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What are your fitness goals?</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., build muscle, lose weight, improve cardio"
                        {...field}
                      />
                    </FormControl>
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
                name="availableEquipment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What equipment do you have available?</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your available equipment" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="bodyweight">Bodyweight</SelectItem>
                        <SelectItem value="dumbbells">Dumbbells</SelectItem>
                        <SelectItem value="resistance_bands">Resistance Bands</SelectItem>
                        <SelectItem value="barbell">Barbell</SelectItem>
                        <SelectItem value="kettlebells">Kettlebells</SelectItem>
                        <SelectItem value="full_gym">Full Gym</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate My Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <Card className="mt-8 text-center">
            <CardContent className="p-6">
                <div className="flex justify-center items-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-lg">Generating your personalized plan... this may take a moment.</p>
                </div>
            </CardContent>
        </Card>
      )}

      {suggestion && dietPlan && audio && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Your Personalized Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-xl mb-2">Workout Suggestion</h3>
              <div
                className="prose prose-sm dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: marked(suggestion) }}
              />
            </div>
             <div>
              <h3 className="font-semibold text-xl mb-2">Diet Plan</h3>
              <p className="text-muted-foreground">{dietPlan}</p>
            </div>
            <div>
              <h3 className="font-semibold text-xl mb-2">Audio Guide</h3>
              <audio controls src={audio} className="w-full">
                Your browser does not support the audio element.
              </audio>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
