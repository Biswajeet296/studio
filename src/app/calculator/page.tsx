
"use client";

import { useState, useRef, useEffect } from "react";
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
import { Calculator, Flame, UtensilsCrossed, Loader2, Sparkles, AlertCircle, Camera, X, Lock } from "lucide-react";
import { useUserSession } from "@/hooks/use-user-session";
import { getFoodCalories, type FoodCalorieOutput } from "@/ai/flows/food-calorie-flow";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
  const { user, loading } = useUserSession();
  const router = useRouter();

  const [dailyCalories, setDailyCalories] = useState<number | null>(null);
  const [foodQuery, setFoodQuery] = useState("");
  const [foodImage, setFoodImage] = useState<File | null>(null);
  const [foodImagePreview, setFoodImagePreview] = useState<string | null>(null);
  const [foodResult, setFoodResult] = useState<FoodCalorieOutput | null>(null);
  const [isFetchingFood, setIsFetchingFood] = useState(false);
  const [foodError, setFoodError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
  
  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [user, loading, router]);


  useEffect(() => {
    if (user) {
      form.reset({
        gender: user.gender === 'girl' ? 'female' : 'male',
        age: user.age || 25,
        weight: user.weight || 70,
        height: user.height || 175,
        activityLevel: "light",
      });
    }
  }, [user, form]);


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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setFoodImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFoodImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
      setFoodImage(null);
      setFoodImagePreview(null);
      if(fileInputRef.current) {
          fileInputRef.current.value = "";
      }
  }

  async function handleFoodLookup() {
    if (!foodQuery.trim() && !foodImage) return;

    setIsFetchingFood(true);
    setFoodError(null);
    setFoodResult(null);

    try {
      const result = await getFoodCalories({ 
          foodQuery,
          photoDataUri: foodImagePreview || undefined
      });
      setFoodResult(result);
    } catch (e) {
      console.error(e);
      setFoodError("Could not fetch calorie information. Please try again.");
    } finally {
      setIsFetchingFood(false);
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
    return null; // Redirect is handled by the useEffect hook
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
                        You need a premium subscription to access the Calorie Calculator and Food Lookup features.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Unlock powerful tools to track your nutrition and reach your fitness goals faster with HomeFit Premium.</p>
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
            <Calculator className="h-8 w-8 text-primary" />
            Daily Calorie Calculator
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
         {dailyCalories !== null && (
              <CardFooter className="flex-col items-center p-6 border-t">
                  <div className="text-center">
                    <CardTitle className="font-headline text-2xl">Your Estimated Daily Calorie Needs</CardTitle>
                    <CardDescription>This is the amount of calories you need to consume daily to maintain your current weight.</CardDescription>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-5xl font-bold text-primary mt-4">
                    <Flame className="h-12 w-12" />
                    <span>{dailyCalories}</span>
                  </div>
                  <p className="text-muted-foreground mt-1">kcal / day</p>
                    <p className="text-xs text-muted-foreground text-center w-full mt-4">
                        This is an estimate. For weight loss, consume slightly fewer calories. For weight gain, consume slightly more. Consult a professional for personalized advice.
                    </p>
              </CardFooter>
          )}
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            Food Calorie Lookup
          </CardTitle>
          <CardDescription>
            Use AI to get calorie information for a specific food item by text or photo.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {foodImagePreview && (
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
                    <Image src={foodImagePreview} alt="Food preview" fill className="object-cover" />
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7 rounded-full"
                        onClick={handleRemoveImage}
                    >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove image</span>
                    </Button>
                </div>
            )}
            <div className="flex gap-2">
              <Input 
                placeholder="e.g., '2 slices of pizza' or 'bowl of salad'"
                value={foodQuery}
                onChange={(e) => setFoodQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFoodLookup()}
                disabled={isFetchingFood}
              />
              <Button variant="outline" size="icon" onClick={() => fileInputRef.current?.click()} disabled={isFetchingFood}>
                  <Camera />
                  <span className="sr-only">Upload Image</span>
              </Button>
              <Input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />

              <Button onClick={handleFoodLookup} disabled={isFetchingFood || (!foodQuery.trim() && !foodImage)}>
                {isFetchingFood ? <Loader2 className="animate-spin"/> : <Sparkles />}
                <span className="sr-only">Get Calories</span>
              </Button>
            </div>
        </CardContent>
        {isFetchingFood && (
            <div className="flex justify-center items-center p-6">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}
        {foodError && (
          <CardFooter>
            <Card className="w-full border-destructive">
              <CardHeader className="flex-row items-center gap-2">
                <AlertCircle className="h-6 w-6 text-destructive" />
                <CardTitle className="text-destructive">Error</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{foodError}</p>
              </CardContent>
            </Card>
          </CardFooter>
        )}
        {foodResult && (
          <CardFooter className="flex-col items-start animate-in fade-in-50">
              <h3 className="font-headline text-xl capitalize">{foodResult.foodName} ({foodResult.quantity})</h3>
              <p className="text-4xl font-bold text-primary my-2">{foodResult.calories} kcal</p>
              <p className="text-sm text-muted-foreground">{foodResult.description}</p>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
