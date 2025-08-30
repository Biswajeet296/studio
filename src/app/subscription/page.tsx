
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
import { Check, Sparkles, Star, UserCheck, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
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
        planName: 'premium'
    },
];

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function SubscriptionPage() {
  const { user, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);

    if (typeof window.Razorpay === 'undefined') {
        toast({
            variant: "destructive",
            title: "Payment Gateway Error",
            description: "Razorpay is not available. Please check your connection or refresh the page.",
        });
        setIsLoading(false);
        return;
    }

    if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
        toast({
            variant: "destructive",
            title: "Configuration Error",
            description: "Razorpay Key ID is not configured. Please contact support.",
        });
        setIsLoading(false);
        return;
    }

    const simulatedOrder = {
        id: "order_" + Math.random().toString(36).substr(2, 9),
        amount: 2900,
        currency: "INR",
    }

    const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: simulatedOrder.amount,
        currency: simulatedOrder.currency,
        name: "HomeFit Premium",
        description: "Yearly Subscription",
        order_id: simulatedOrder.id,
        handler: function (response: any) {
            console.log("Payment successful", response);
            updateUserSession({ plan: 'premium' });
            toast({
                title: "Upgrade Successful!",
                description: "Welcome to HomeFit Premium. You now have access to all features.",
            });
            router.push("/ai-trainer");
        },
        prefill: {
            name: user?.name || "",
            email: user?.email || "",
        },
        theme: {
            color: "#2563EB"
        },
        modal: {
            ondismiss: function() {
                toast({
                    variant: "destructive",
                    title: "Payment Cancelled",
                    description: "Your payment process was cancelled.",
                });
                setIsLoading(false);
            }
        }
    };
    
    try {
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function (response: any){
            toast({
                variant: "destructive",
                title: "Payment Failed",
                description: response.error.description,
            });
            setIsLoading(false);
        });
        rzp.open();
    } catch (error) {
        console.error("Razorpay error", error);
        toast({
            variant: "destructive",
            title: "Payment Error",
            description: "Could not open payment window. Please try again.",
        });
        setIsLoading(false);
    }
  };

  const handleUpgrade = () => {
    if (!user) {
      router.push("/login?redirect=/subscription");
      return;
    }
    handlePayment();
  };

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
                 <Button
                  className="w-full"
                  onClick={isPremiumPlan ? handleUpgrade : undefined}
                  disabled={isCurrentPlan || isLoading}
                >
                    {isCurrentPlan ? (
                        <>
                            <UserCheck className="mr-2 h-4 w-4" />
                            {plan.cta}
                        </>
                    ) : (
                       <>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                        {isLoading ? 'Processing...' : 'Complete Payment'}
                       </>
                    )}
                </Button>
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
