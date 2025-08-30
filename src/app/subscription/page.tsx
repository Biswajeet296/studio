
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Gem, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function SubscriptionPage() {
  const { user, updateUserSession, isAdmin } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const handleSelectPlan = (plan: "basic" | "premium") => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Not Logged In",
        description: "Please log in to select a subscription.",
      });
      router.push("/login");
      return;
    }

    updateUserSession({ subscription: plan });
    toast({
      title: "Subscription Updated!",
      description: `You are now on the ${
        plan.charAt(0).toUpperCase() + plan.slice(1)
      } plan.`,
    });
    router.push(plan === "premium" ? "/ai-trainer" : "/");
  };

  if (isAdmin) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-center">
                <Gem className="w-16 h-16 text-primary mb-4" />
                <h1 className="text-3xl font-bold mb-2">Admin Access</h1>
                <p className="text-muted-foreground max-w-md">
                    As an admin, you have full access to all features, including the AI Trainer.
                </p>
                <Button onClick={() => router.push('/')} className="mt-4">Go to Dashboard</Button>
          </div>
      )
  }

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Unlock your potential with the right plan for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card className={cn("border-2", user?.subscription === 'basic' ? 'border-primary' : 'border-border')}>
          <CardHeader>
            <CardTitle className="font-headline">Basic</CardTitle>
            <CardDescription>
              Get started with our core fitness features.
            </CardDescription>
            <div className="text-4xl font-bold pt-4">
              ₹9 <span className="text-lg font-normal text-muted-foreground">/ year</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Browse all workouts</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Track your progress</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Music integration</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={() => handleSelectPlan("basic")}
              disabled={user?.subscription === "basic"}
            >
              {user?.subscription === "basic" ? "Current Plan" : "Choose Basic"}
            </Button>
          </CardFooter>
        </Card>

        <Card className={cn("border-2", user?.subscription === 'premium' ? 'border-primary' : 'border-border')}>
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="font-headline flex items-center gap-2">
                      <Gem className="h-6 w-6 text-primary" />
                      Premium
                    </CardTitle>
                    <CardDescription>
                    Unlock the full potential of HomeFit.
                    </CardDescription>
                </div>
                <div className="text-xs font-bold bg-primary text-primary-foreground py-1 px-2 rounded-full">
                    BEST VALUE
                </div>
            </div>
            <div className="text-4xl font-bold pt-4">
              ₹29 <span className="text-lg font-normal text-muted-foreground">/ year</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
               <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>All features from Basic</span>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="font-semibold">AI Personal Trainer</span>
              </li>
               <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Personalized workout plans</span>
              </li>
               <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                <span>Custom diet suggestions</span>
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className="w-full"
              onClick={() => handleSelectPlan("premium")}
              disabled={user?.subscription === "premium"}
            >
              {user?.subscription === "premium"
                ? "Current Plan"
                : "Upgrade to Premium"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
