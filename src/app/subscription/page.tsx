
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { Check, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    name: "Monthly",
    price: "$9.99",
    period: "/month",
    features: [
      "Unlimited AI-powered workouts",
      "Personalized workout plans",
      "Track your progress",
      "Email support",
    ],
    cta: "Upgrade to Monthly",
    popular: false,
  },
  {
    name: "Yearly",
    price: "$99.99",
    period: "/year",
    features: [
        "All features from Monthly",
        "Save 20% with annual billing",
        "Priority support",
        "Early access to new features",
    ],
    cta: "Upgrade to Yearly",
    popular: true,
  },
];

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState("Yearly");
  const { user, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const handleUpgrade = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    updateUserSession({ plan: 'premium' });
    toast({
        title: "Upgrade Successful!",
        description: "Welcome to HomeFit Premium. You now have access to all features.",
    });
    router.push("/ai-trainer");
  };

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Unlock your full potential with HomeFit Premium.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col",
              selectedPlan === plan.name && "border-primary ring-2 ring-primary"
            )}
            onClick={() => setSelectedPlan(plan.name)}
          >
            <CardHeader className="relative">
              {plan.popular && (
                <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    MOST POPULAR
                </div>
              )}
              <CardTitle className="font-headline text-2xl">{plan.name}</CardTitle>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground ml-1">{plan.period}</span>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                onClick={handleUpgrade}
                disabled={selectedPlan !== plan.name}
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
