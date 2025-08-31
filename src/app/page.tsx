
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, LineChart, Bot, Sparkles, UtensilsCrossed, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useUserSession } from "@/hooks/use-user-session";

export default function Home() {
  const { user } = useUserSession();
  const isPremium = user?.plan === 'premium';

  return (
    <div className="flex flex-col gap-8">
      <div className="relative rounded-xl overflow-hidden">
        <Image 
          src="https://picsum.photos/1200/400"
          alt="Hero image with dumbbells"
          width={1200}
          height={400}
          className="w-full object-cover aspect-[3/1]"
          data-ai-hint="dumbbells fitness"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-2">Welcome to HomeFit, {user?.name || user?.email}!</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">Your personal home fitness companion. Get ready to transform your body and mind.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1.5">
              <CardTitle className="font-headline">Browse Workouts</CardTitle>
              <CardDescription>Explore our extensive library</CardDescription>
            </div>
            <Dumbbell className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="mb-4">Find the perfect routine for any fitness level and goal. From legs to chest, we've got you covered.</p>
            <Button asChild>
              <Link href="/workouts">Start a Workout</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between">
             <div className="space-y-1.5">
              <CardTitle className="font-headline">Track Your Progress</CardTitle>
              <CardDescription>Stay motivated and consistent</CardDescription>
            </div>
            <LineChart className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="mb-4">Log your completed workouts and visualize your journey to a healthier, stronger you.</p>
            <Button asChild>
              <Link href="/progress">View Progress</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="hover:shadow-lg transition-shadow bg-primary/5 border-primary/20">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Bot className="h-10 w-10 text-primary flex-shrink-0" />
                    <div>
                        <CardTitle className="font-headline text-2xl">AI Personal Trainer</CardTitle>
                        <CardDescription>Get a workout plan generated just for you. (Premium Feature)</CardDescription>
                    </div>
                </div>
                 <Button asChild className="w-full md:w-auto">
                    <Link href={isPremium ? "/ai-trainer" : "/subscription"}>
                        {isPremium ? <Sparkles className="mr-2 h-4 w-4" /> : <Star className="mr-2 h-4 w-4" />}
                        {isPremium ? "Try the AI Trainer" : "Upgrade to Premium"}
                    </Link>
                </Button>
            </div>
          </CardHeader>
          <CardContent>
              <p className="text-muted-foreground text-sm">
                Let AI create your perfect 7-day workout schedule based on your unique goals and available equipment. It's like having a personal trainer in your pocket.
              </p>
          </CardContent>
      </Card>
      
      <Card className="hover:shadow-lg transition-shadow bg-primary/5 border-primary/20">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <UtensilsCrossed className="h-10 w-10 text-primary flex-shrink-0" />
                    <div>
                        <CardTitle className="font-headline text-2xl">AI Calorie Calculator</CardTitle>
                        <CardDescription>Estimate your daily needs and look up food calories. (Premium Feature)</CardDescription>
                    </div>
                </div>
                <Button asChild className="w-full md:w-auto">
                   <Link href={isPremium ? "/calculator" : "/subscription"}>
                        {isPremium ? <Sparkles className="mr-2 h-4 w-4" /> : <Star className="mr-2 h-4 w-4" />}
                        {isPremium ? "Try the AI Calculator" : "Upgrade to Premium"}
                    </Link>
                </Button>
            </div>
          </CardHeader>
          <CardContent>
              <p className="text-muted-foreground text-sm">
                Achieve your diet goals. Estimate your daily calorie needs and use our AI-powered food lookup to get nutritional information from just a photo or description.
              </p>
          </CardContent>
      </Card>
    </div>
  );
}
