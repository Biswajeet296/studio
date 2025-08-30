
"use client";

import { useEffect, useRef, useState } from "react";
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
import { Check, Sparkles, Star, UserCheck, PartyPopper, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import Script from "next/script";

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
        price: "₹1",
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
    },
];

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function SubscriptionPage() {
  const { user, loading, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);

  const handleUpgrade = () => {
    setPaymentInitiated(true);
    // Direct user to external payment link
    window.open('https://rzp.io/rzp/vtoAEqA', '_blank');
  };
  
  const handleConfirmPayment = () => {
    updateUserSession({ plan: 'premium' });
    toast({
        title: "Upgrade Successful!",
        description: "Welcome to Premium! All features are now unlocked.",
    });
    router.push('/ai-trainer');
  };


  if (loading) {
      return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      );
  }

  if (!user) {
      // useEffect will handle the redirect, return null or a loader to prevent flicker
      return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      );
  }
  
  if (user.plan === 'premium') {
    return (
        <div className="container mx-auto max-w-2xl text-center py-12">
            <Card className="bg-gradient-to-br from-primary/10 to-transparent">
                <CardHeader>
                    <div className="mx-auto bg-primary text-primary-foreground p-4 rounded-full w-fit mb-4">
                        <PartyPopper className="h-10 w-10" />
                    </div>
                    <CardTitle className="font-headline text-3xl">You are a Premium Member!</CardTitle>
                    <CardDescription>
                       You have full access to all the features of HomeFit. Enjoy your personalized workouts!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/ai-trainer">
                             <Sparkles className="mr-2 h-4 w-4" />
                            Go to AI Trainer
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <>
    <Script src="https://checkout.razorpay.com/v1/checkout.js" />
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
                       <Button asChild className="w-full">
                          <Link href="https://rzp.io/rzp/vtoAEqA" target="_blank">
                             <Sparkles className="mr-2 h-4 w-4" />
                              Upgrade to Premium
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
        
         <Card className="mt-8 text-center">
            <CardHeader>
                <CardTitle className="font-headline">Already Paid?</CardTitle>
                <CardDescription>If you have completed the payment, click the button below to activate your premium plan.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button onClick={handleConfirmPayment}>
                    <Check className="mr-2 h-4 w-4" />
                    I've Completed the Payment
                </Button>
            </CardContent>
        </Card>
      
         <div className="text-center mt-8">
            <Button variant="link" asChild>
                <Link href="/">Skip for now</Link>
            </Button>
        </div>
    </div>
    </>
  );
}
