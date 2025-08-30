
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
        const buttonContent = paymentButtonRef.current.innerHTML;
        paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="mr-2 h-4 w-4 animate-spin" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4Z" fill-opacity="0.2"></path><path d="M12 2C17.5228 2 22 6.47715 22 12C22 13.8291 21.4887 15.5489 20.5901 17.0142L19.4142 15.8384C20.0333 14.7824 20.3636 13.5613 20.3636 12.2727C20.3636 7.91574 16.7479 4.36364 12.2727 4.36364C7.91574 4.36364 4.36364 7.91574 4.36364 12.2727C4.36364 16.6297 7.91574 20.1818 12.2727 20.1818C13.5613 20.1818 14.7824 19.8515 15.8384 19.2324L17.0142 20.4082C15.5489 21.3068 13.8291 21.8182 12 21.8182C6.58172 21.8182 2.18182 17.4183 2.18182 12C2.18182 6.58172 6.58172 2.18182 12 2.18182Z"></path></svg>Upgrading...</span>`;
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
            if (paymentButtonRef.current) paymentButtonRef.current.disabled = false;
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
                if (paymentButtonRef.current) {
                    paymentButtonRef.current.disabled = false;
                    paymentButtonRef.current.innerHTML = `<span class="flex items-center justify-center"><svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="mr-2 h-4 w-4" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12.0001 2.00004C17.5229 2.00004 22.0001 6.4772 22.0001 12C22.0001 17.5229 17.5229 22 12.0001 22C6.4772 22 2.00006 17.5229 2.00006 12C2.00006 6.4772 6.4772 2.00004 12.0001 2.00004ZM11.0001 16L18.0711 8.92896L16.6569 7.51475L11.0001 13.1716L8.17163 10.3432L6.75742 11.7574L11.0001 16Z"></path></svg> Complete Payment</span>`;
                }
                toast({
                    variant: "destructive",
                    title: "Payment Cancelled",
                    description: "Your payment process was cancelled.",
                });
            }
        }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleUpgrade = () => {
    if (paymentButtonRef.current?.disabled) return;
    
    if (!user) {
      router.push("/login?redirect=/subscription");
      return;
    }

    if (typeof window.Razorpay === 'undefined') {
        toast({
            variant: "destructive",
            title: "Payment Gateway Error",
            description: "Razorpay is not available. Please check your connection or refresh the page.",
        });
        return;
    }

    if (!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID) {
        toast({
            variant: "destructive",
            title: "Configuration Error",
            description: "Razorpay Key ID is not configured. Please contact support.",
        });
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

    