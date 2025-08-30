
"use client";

import { useEffect } from "react";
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
import { Check, Sparkles, Star, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

const plans = [
    {
        name: "Free",
        price: "₹0",
        period: "/year",
        features: [
            "Access to all basic workouts",
            "Track your progress",
            "Community support",
        ],
        cta: "Current Plan",
        isCurrent: (plan: string) => plan === 'free',
        planName: 'free'
    },
    {
        name: "Premium",
        price: "₹29",
        period: "/year",
        features: [
            "Unlimited AI-powered workouts",
            "Personalized workout plans",
            "Early access to new features",
            "Priority support",
        ],
        cta: "Upgrade to Premium",
        isCurrent: (plan: string) => plan === 'premium',
        planName: 'premium',
        paymentLink: "https://rzp.io/rzp/vtoAEqA"
    },
];


export default function SubscriptionPage() {
  const { user, loading } = useUserSession();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);


  if (loading || !user) {
      return null;
  }

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold">Choose Your Plan</h1>
        <p className="text-muted-foreground mt-2">
          Unlock your full potential with HomeFit Premium.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {plans.map((plan) => {
           const isCurrentPlan = user ? plan.isCurrent(user.plan) : plan.planName === 'free';
           const isPremiumPlan = plan.name === 'Premium';

           return (
            <Card
              key={plan.name}
              className={cn(
                "flex flex-col",
                isPremiumPlan && "border-primary ring-2 ring-primary"
              )}
            >
              <CardHeader className="relative">
                {isPremiumPlan && (
                  <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-full flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      BEST VALUE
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
                 {isPremiumPlan ? (
                    <Button className="w-full" asChild>
                        <Link href={plan.paymentLink!} target="_blank" rel="noopener noreferrer">
                             <Sparkles className="mr-2 h-4 w-4" />
                            {isCurrentPlan ? "Manage Subscription" : "Upgrade to Premium"}
                        </Link>
                    </Button>
                 ) : (
                    <Button
                      className="w-full"
                      disabled={isCurrentPlan}
                    >
                        <UserCheck className="mr-2 h-4 w-4" />
                        {plan.cta}
                    </Button>
                 )}
              </CardFooter>
            </Card>
           )
        })}
      </div>
      <div className="text-center mt-8">
          <Button variant="link" asChild>
              <Link href="/">Skip for now</Link>
          </Button>
      </div>
    </div>
  );
}
