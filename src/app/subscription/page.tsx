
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
import { Check, Star, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    name: "Basic",
    price: "Free",
    priceAnnual: "₹0 / year",
    features: [
      "Access to all exercises",
      "Track your progress",
      "Browse workout library",
    ],
    cta: "Your Current Plan",
    plan: "basic",
  },
  {
    name: "Premium",
    price: "₹29 / year",
    priceAnnual: "",
    features: [
        "All features from Basic",
        "AI Personal Trainer",
        "Personalized workout plans",
        "Custom diet suggestions",
        "Priority support"
    ],
    cta: "Upgrade to Premium",
    plan: "premium",
  },
];

export default function SubscriptionPage() {
  const { user, updateUserSession, isAdmin } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const handleSelectPlan = (plan: 'basic' | 'premium') => {
    updateUserSession({ plan });
    toast({
        title: "Plan Updated!",
        description: `You are now on the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan.`,
    });
    router.push('/ai-trainer');
  };

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">
          Choose Your Plan
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Unlock your full potential with the right plan for your fitness journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`flex flex-col ${
              plan.name === "Premium"
                ? "border-primary shadow-lg"
                : ""
            }`}
          >
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-3xl flex items-center justify-center gap-2">
                 {plan.name === "Premium" ? <Star className="text-yellow-400"/> : <Zap/>}
                {plan.name}
              </CardTitle>
              <CardDescription className="text-4xl font-bold">{plan.price}</CardDescription>
              {plan.priceAnnual && (
                  <p className="text-sm text-muted-foreground">{plan.priceAnnual}</p>
              )}
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                variant={plan.name === 'Premium' ? 'default' : 'outline'}
                disabled={isAdmin || user?.plan === plan.plan}
                onClick={() => handleSelectPlan(plan.plan as 'basic' | 'premium')}
              >
                {isAdmin ? 'Admin Access' : (user?.plan === plan.plan ? 'Current Plan' : plan.cta) }
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

