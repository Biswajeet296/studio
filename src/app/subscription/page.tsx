
"use client";

import { useEffect, useRef } from "react";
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
  const paymentButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);


  const handlePayment = () => {
    const button = paymentButtonRef.current;
    if (!button) return;

    button.disabled = true;
    button.innerHTML = `<span class="flex items-center gap-2"><svg class="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">...</svg>Processing...</span>`;

    const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: 2900, // amount in the smallest currency unit
        currency: "INR",
        name: "HomeFit Premium",
        description: "Yearly Subscription",
        handler: function (response: any) {
            updateUserSession({ plan: 'premium' });
            toast({
                title: "Upgrade Successful!",
                description: "Welcome to Premium! All features are now unlocked.",
            });
            router.push('/ai-trainer');
        },
        prefill: {
            name: user?.name,
            email: user?.email,
        },
        theme: {
            color: "#2563EB"
        },
        modal: {
            ondismiss: function() {
                if (button) {
                    button.disabled = false;
                    button.innerHTML = `<span class="flex items-center gap-2"><svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>Upgrade to Premium</span>`;
                }
            }
        }
    };
    
    if (window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.open();
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Razorpay script not loaded. Please try again in a moment.",
        });
        if (button) {
          button.disabled = false;
          button.innerHTML = `<span>Upgrade to Premium</span>`;
        }
    }
  };

  if (loading || !user) {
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
                        <Button className="w-full" onClick={handlePayment} ref={paymentButtonRef}>
                             <Sparkles className="mr-2 h-4 w-4" />
                            {isCurrentPlan ? "Manage Subscription" : "Upgrade to Premium"}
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
    </>
  );
}
