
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
import { Input } from "@/components/ui/input";
import { Calculator, Flame } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";

const formSchema = z.object({
  gender: z.enum(["male", "female"]),
  age: z.coerce.number().min(15, "Must be at least 15 years old"),
  weight: z.coerce.number().min(30, "Weight must be a positive number"),
  height: z.coerce.number().min(100, "Height must be a positive number"),
  activityLevel: z.enum([
    "sedentary",
    "light",
    "moderate",
    "active",
    "extra_active",
  ]),
});

type FormData = z.infer<typeof formSchema>;

const activityFactors = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  extra_active: 1.9,
};

export default function CalculatorPage() {
  const { user } = useUserSession();
  const [dailyCalories, setDailyCalories] = useState<number | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gender: user?.gender === 'girl' ? 'female' : 'male',
      age: user?.age || 25,
      weight: user?.weight || 70,
      height: user?.height || 175,
      activityLevel: "light",
    },
  });

  function onSubmit(data: FormData) {
    const { gender, age, weight, height, activityLevel } = data;

    let bmr: number;
    if (gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const tdee = bmr * activityFactors[activityLevel];
    setDailyCalories(Math.round(tdee));
  }

  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <Calculator className="h-8 w-8 text-primary" />
            Calorie Calculator
          </CardTitle>
          <CardDescription>
            Estimate your daily calorie needs to maintain your current weight.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex items-center gap-6"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="male" />
                        </FormControl>
                        <FormLabel className="font-normal">Male</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="female" />
                        </FormControl>
                        <FormLabel className="font-normal">Female</FormLabel>
                      </FormItem>
                    </RadioGroup>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g. 25" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Weight (kg)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g. 70" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Height (cm)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g. 175" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="activityLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weekly Activity Level</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your activity level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="sedentary">
                          Sedentary (little or no exercise)
                        </SelectItem>
                        <SelectItem value="light">
                          Lightly active (exercise 1-3 days/week)
                        </SelectItem>
                        <SelectItem value="moderate">
                          Moderately active (exercise 3-5 days/week)
                        </SelectItem>
                        <SelectItem value="active">
                          Active (exercise 6-7 days/week)
                        </SelectItem>
                        <SelectItem value="extra_active">
                           Extra active (very hard exercise & physical job)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Calculate
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {dailyCalories !== null && (
          <Card className="mt-6 animate-in fade-in-50">
              <CardHeader className="text-center">
                  <CardTitle className="font-headline text-2xl">Your Estimated Daily Calorie Needs</CardTitle>
                  <CardDescription>This is the amount of calories you need to consume daily to maintain your current weight.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                  <div className="flex items-center justify-center gap-2 text-5xl font-bold text-primary">
                    <Flame className="h-12 w-12" />
                    <span>{dailyCalories}</span>
                  </div>
                  <p className="text-muted-foreground mt-1">kcal / day</p>
              </CardContent>
               <CardFooter>
                    <p className="text-xs text-muted-foreground text-center w-full">
                        This is an estimate. For weight loss, consume slightly fewer calories. For weight gain, consume slightly more. Consult a professional for personalized advice.
                    </p>
                </CardFooter>
          </Card>
      )}

    </div>
  );
}
