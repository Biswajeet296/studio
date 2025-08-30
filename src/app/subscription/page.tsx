
"use client";

import { useRef } from "react";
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
  const paymentButtonRef = useRef<HTMLButtonElement>(null);


  const handlePayment = async () => {
    if (paymentButtonRef.current) {
        paymentButtonRef.current.disabled = true;
        paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>Processing...</span>`;
    }

    if (typeof window.Razorpay === 'undefined') {
        toast({
            variant: "destructive",
            title: "Payment Gateway Error",
            description: "Razorpay is not available. Please check your connection or refresh the page.",
        });
        if (paymentButtonRef.current) {
            paymentButtonRef.current.disabled = false;
            paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M4 17v4m-2-2h4m11-12v4m2-2h-4m2 12v4m2-2h-4M12 3v4m-2 2h4m-2 12v4m-2-2h4"></path></svg>Complete Payment</span>`;
        }
        return;
    }

    if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
        toast({
            variant: "destructive",
            title: "Configuration Error",
            description: "Razorpay Key ID is not configured. Please contact support.",
        });
        if (paymentButtonRef.current) {
            paymentButtonRef.current.disabled = false;
            paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M4 17v4m-2-2h4m11-12v4m2-2h-4m2 12v4m2-2h-4M12 3v4m-2 2h4m-2 12v4m-2-2h4"></path></svg>Complete Payment</span>`;
        }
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
                if (paymentButtonRef.current && !paymentButtonRef.current.disabled) return;
                
                toast({
                    variant: "destructive",
                    title: "Payment Cancelled",
                    description: "Your payment process was cancelled.",
                });
                if (paymentButtonRef.current) {
                    paymentButtonRef.current.disabled = false;
                    paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M4 17v4m-2-2h4m11-12v4m2-2h-4m2 12v4m2-2h-4M12
                    3v4m-2 2h4m-2 12v4m-2-2h4"></path></svg>Complete Payment</span>`;
                }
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
             if (paymentButtonRef.current) {
                paymentButtonRef.current.disabled = false;
                paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M4 17v4m-2-2h4m11-12v4m2-2h-4m2 12v4m2-2h-4M12 3v4m-2 2h4m-2 12v4m-2-2h4"></path></svg>Complete Payment</span>`;
            }
        });
        rzp.open();
    } catch (error) {
        console.error("Razorpay error", error);
        toast({
            variant: "destructive",
            title: "Payment Error",
            description: "Could not open payment window. Please try again.",
        });
        if (paymentButtonRef.current) {
            paymentButtonRef.current.disabled = false;
            paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M4 17v4m-2-2h4m11-12v4m2-2h-4m2 12v4m2-2h-4M12 3v4m-2 2h4m-2 12v4m-2-2h4"></path></svg>Complete Payment</span>`;
        }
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
                  ref={paymentButtonRef}
                  className="w-full"
                  onClick={isPremiumPlan ? handleUpgrade : undefined}
                  disabled={isCurrentPlan}
                >
                    {isCurrentPlan ? (
                        <>
                            <UserCheck className="mr-2 h-4 w-4" />
                            {plan.cta}
                        </>
                    ) : (
                       <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Complete Payment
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
