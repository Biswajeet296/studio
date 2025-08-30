
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useUserSession } from "@/hooks/use-user-session";
import { CheckCircle, Star } from "lucide-react";
import { useRouter } from "next/navigation";

const plans = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Get started with our basic features.",
    features: [
      "Access to all workouts",
      "Progress tracking",
      "Music integration",
    ],
    cta: "Select Basic Plan",
    planId: "basic",
  },
  {
    name: "Premium",
    price: "₹29",
    period: "/ year",
    description: "Unlock all features and support the app.",
    features: [
      "All features from Basic",
      "Personalized AI Trainer",
      "Advanced progress analytics",
      "Priority support",
    ],
    cta: "Upgrade to Premium",
    planId: "premium",
    isPremium: true,
  },
];

export default function SubscriptionPage() {
  const { user, updateUserSession, isAdmin } = useUserSession();
  const router = useRouter();

  const handleSelectPlan = (planId: "basic" | "premium") => {
    if (isAdmin) return; // Admins shouldn't change plans this way
    updateUserSession({ plan: planId });
    router.push("/ai-trainer");
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Select the plan that best fits your fitness journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {plans.map((plan) => (
          <Card key={plan.name} className={`flex flex-col ${plan.isPremium ? 'border-primary shadow-lg' : ''}`}>
            <CardHeader>
              <CardTitle className="font-headline text-3xl flex items-center gap-2">
                {plan.name} {plan.isPremium && <Star className="w-6 h-6 text-accent" />}
              </CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleSelectPlan(plan.planId as "basic" | "premium")}
                className="w-full"
                variant={plan.isPremium ? "default" : "outline"}
                disabled={user?.plan === plan.planId || isAdmin}
              >
                {isAdmin ? "Admin Access" : user?.plan === plan.planId ? "Current Plan" : plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
