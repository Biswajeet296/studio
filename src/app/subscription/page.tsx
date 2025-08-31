
"use client";

import { useEffect, useState } from "react";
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
import { Check, Star, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Script from 'next/script';

const freePerks = [
    "Access to all basic workouts",
    "Track your progress",
    "Basic calorie calculator",
];

const premiumPerks = [
    "All features from the Free plan",
    "AI Personal Trainer",
    "AI Food Calorie Lookup",
    "Priority Support"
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
  const [isUpgrading, setIsUpgrading] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);

  const handleUpgrade = async () => {
     setIsUpgrading(true);

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_RBzAMss0nQ09cs", // Using your live key from .env
        amount: "100", // amount in the smallest currency unit (100 paise = 1 INR)
        currency: "INR",
        name: "HomeFit Premium",
        description: "Monthly Subscription",
        image: "https://example.com/your_logo.jpg", // Replace with your logo
        handler: function (response: any){
            // This is a mock success handler
            console.log("Payment successful", response);
            updateUserSession({ plan: 'premium' });
            toast({
                title: "Upgrade Successful!",
                description: "Welcome to Premium! All features are now unlocked.",
            });
            setIsUpgrading(false);
            router.push('/');
        },
        prefill: {
            name: user?.name || "HomeFit User",
            email: user?.email,
        },
        notes: {
            address: "HomeFit Corporate Office"
        },
        theme: {
            "color": "#2563EB" // This is a blue color, matching the theme
        },
        modal: {
            ondismiss: function(){
                console.log('Checkout form closed');
                setIsUpgrading(false);
            }
        }
    };
    
    // Simulate API call and Razorpay checkout
    setTimeout(() => {
        try {
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch(e) {
            console.error("Razorpay Error:", e);
            toast({
                variant: 'destructive',
                title: 'Payment Gateway Error',
                description: 'Could not connect to the payment gateway. This is a mock error.',
            });
             // Simulate success anyway for prototype purposes
            updateUserSession({ plan: 'premium' });
            toast({
                title: "Upgrade Successful!",
                description: "Welcome to Premium! All features are now unlocked (mock success).",
            });
            router.push('/');
            setIsUpgrading(false);
        }

    }, 1000);
  }
  
  if (loading || !user) {
      return (
        <div className="flex justify-center items-center h-full">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      );
  }
  
     return (
        <>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />
        <div className="container mx-auto max-w-4xl py-12">
            <div className="text-center mb-12">
                <h1 className="font-headline text-4xl font-bold">Choose Your Plan</h1>
                <p className="text-muted-foreground mt-2">Unlock your full potential with HomeFit Premium.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Free</CardTitle>
                        <CardDescription>Your current plan. Get started with our essential features.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <p className="text-4xl font-bold">₹0<span className="text-lg font-normal text-muted-foreground">/month</span></p>
                        <ul className="space-y-2">
                           {freePerks.map(perk => (
                               <li key={perk} className="flex items-center gap-2">
                                   <Check className="h-5 w-5 text-green-500" />
                                   <span className="text-muted-foreground">{perk}</span>
                               </li>
                           ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full" disabled>
                           Your Current Plan
                        </Button>
                    </CardFooter>
                </Card>
                 <Card className="border-primary border-2 flex flex-col relative overflow-hidden">
                    <div className="bg-primary text-primary-foreground text-center py-1 text-sm font-semibold">
                       Best Value
                    </div>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Premium</CardTitle>
                        <CardDescription>Unlock AI-powered tools and achieve your goals faster.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <p className="text-4xl font-bold">₹1<span className="text-lg font-normal text-muted-foreground">/month</span></p>
                         <ul className="space-y-2">
                           {premiumPerks.map(perk => (
                               <li key={perk} className="flex items-center gap-2">
                                   <Check className="h-5 w-5 text-primary" />
                                   <span>{perk}</span>
                               </li>
                           ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        {user.plan === 'premium' ? (
                            <Button variant="outline" className="w-full" disabled>
                                You are a Premium Member
                            </Button>
                        ) : (
                             <Button className="w-full" onClick={handleUpgrade} disabled={isUpgrading}>
                                {isUpgrading && <Loader2 className="animate-spin mr-2"/>}
                                <Star className="mr-2 h-4 w-4" /> Upgrade to Premium
                            </Button>
                        )}
                    </CardFooter>
                </Card>
            </div>
        </div>
        </>
    )
}
