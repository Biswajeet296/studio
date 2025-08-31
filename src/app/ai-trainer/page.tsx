
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useUserSession } from "@/hooks/use-user-session";
import { useRouter } from "next/navigation";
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
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Loader2,
  Sparkles,
  Bot,
  AlertCircle,
  Dumbbell,
  Star,
} from "lucide-react";
import {
  generateWorkoutPlan,
  type AITrainerOutput,
} from "@/ai/flows/ai-trainer-flow";
import Link from "next/link";

const equipmentList = [
  { id: "bodyweight", label: "Bodyweight" },
  { id: "dumbbells", label: "Dumbbells" },
  { id: "resistance_bands", label: "Resistance Bands" },
  { id: "kettlebell", label: "Kettlebell" },
  { id: "pull_up_bar", label: "Pull-up Bar" },
];

const formSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]),
  goals: z
    .string()
    .min(10, "Please describe your goals in more detail."),
  duration: z
    .coerce.number()
    .min(15, "Duration must be at least 15 minutes.")
    .max(120, "Duration cannot exceed 120 minutes."),
  equipment: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
      message: "You have to select at least one equipment option.",
    }),
});

type FormData = z.infer<typeof formSchema>;

export default function AITrainerPage() {
  const { user, loading } = useUserSession();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [workoutPlan, setWorkoutPlan] =
    useState<AITrainerOutput | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessLevel: "beginner",
      goals: "",
      duration: 30,
      equipment: ["bodyweight"],
    },
  });

  async function onSubmit(data: FormData) {
    setIsLoading(true);
    setError(null);
    setWorkoutPlan(null);
    try {
      const result = await generateWorkoutPlan(data);
      setWorkoutPlan(result);
    } catch (e) {
      console.error(e);
      setError("Failed to generate workout plan. Please try again later.");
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
    router.replace("/login");
    return null;
  }

  if (user.plan !== "premium") {
    return (
      <Card className="text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary p-4 rounded-full w-fit mb-4">
            <Star className="h-10 w-10" />
          </div>
          <CardTitle className="font-headline text-3xl">
            Upgrade to Premium
          </CardTitle>
          <CardDescription>
            The AI Personal Trainer is a premium feature. Unlock personalized
            workout plans by upgrading your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/premium">
              <Sparkles className="mr-2 h-4 w-4" />
              Upgrade Now
            </Link>
          </Button>
        </CardContent>
      </Card>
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
            Describe your fitness goals and available equipment to generate a
            personalized 7-day workout plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Level</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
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
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Goals</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., lose 10 pounds, build arm muscle"
                        {...field}
                      />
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
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="e.g., 45"
                        {...field}
                      />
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
                      <FormLabel>Available Equipment</FormLabel>
                      <FormMessage className="text-xs" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {equipmentList.map((item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="equipment"
                          render={({ field }) => (
                            <FormItem
                              key={item.id}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([
                                          ...field.value,
                                          item.id,
                                        ])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item.id
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <Sparkles />
                )}
                {isLoading
                  ? "Generating Plan..."
                  : "Generate Workout Plan"}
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
            <CardTitle className="font-headline text-3xl">
              Your 7-Day Workout Plan
            </CardTitle>
            <CardDescription>
              Follow this plan consistently for the best results. Remember
              to warm up before and cool down after each workout.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {workoutPlan.workoutPlan.map((day, index) => (
                <AccordionItem value={`day-${index}`} key={index}>
                  <AccordionTrigger className="text-lg font-bold">
                    {day.day}
                  </AccordionTrigger>
                  <AccordionContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Exercise</TableHead>
                          <TableHead>Sets</TableHead>
                          <TableHead>Reps</TableHead>
                          <TableHead>Rest</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {day.exercises.map((ex, exIndex) => (
                          <TableRow key={exIndex}>
                            <TableCell className="font-medium">
                              {ex.name}
                            </TableCell>
                            <TableCell>{ex.sets}</TableCell>
                            <TableCell>{ex.reps}</TableCell>
                            <TableCell>{ex.rest}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Card className="mt-6 bg-secondary/50">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <Dumbbell className="w-5 h-5" />
                  Trainer's Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {workoutPlan.tips}
                </p>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
