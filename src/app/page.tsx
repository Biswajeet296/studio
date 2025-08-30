
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dumbbell, Bot, LineChart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative rounded-xl overflow-hidden">
        <Image 
          src="https://picsum.photos/1200/400"
          alt="Hero image of a person working out"
          width={1200}
          height={400}
          className="w-full object-cover aspect-[3/1]"
          data-ai-hint="fitness workout"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8">
          <h1 className="font-headline text-4xl md:text-6xl font-bold text-white mb-2">Welcome to HomeFit</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">Your personal home fitness companion. Get ready to transform your body and mind.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              <CardTitle className="font-headline">AI-Powered Coach</CardTitle>
              <CardDescription>Personalized workout plans</CardDescription>
            </div>
            <Bot className="h-8 w-8 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="mb-4">Let our AI generate a custom workout tailored to your goals, experience, and available equipment.</p>
            <Button asChild>
              <Link href="/ai-coach">Get AI Plan</Link>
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
    </div>
  );
}
