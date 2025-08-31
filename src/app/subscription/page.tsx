
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { PartyPopper, Sparkles, Loader2, CheckCircle, Star } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useToast } from "@/hooks/use-toast";

declare const Razorpay: any;

export default function SubscriptionPage() {
  const { user, loading, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);

  const handlePayment = async () => {
    if (!user) return;
    setIsProcessing(true);

    const options = {
        key: "rzp_test_rGblwDRrYkZvOp", // Replace with your key
        amount: "9900", // amount in the smallest currency unit (99 INR)
        currency: "INR",
        name: "HomeFit Premium",
        description: "One-Time Payment for Lifetime Access",
        image: "/logo.png", // Replace with your logo URL
        handler: function (response: any) {
            console.log("Payment successful", response);
            updateUserSession({ plan: 'premium' });
            toast({
                title: "Upgrade Successful!",
                description: "Welcome to HomeFit Premium. All features are now unlocked.",
            });
            router.push('/ai-trainer');
            setIsProcessing(false);
        },
        prefill: {
            name: user.name || "Valued User",
            email: user.email,
        },
        theme: {
            color: "#2563EB"
        },
        modal: {
            ondismiss: function() {
                setIsProcessing(false);
                toast({
                    variant: "destructive",
                    title: "Payment Cancelled",
                    description: "The payment process was not completed.",
                });
            }
        }
    };

    const rzp = new Razorpay(options);
    rzp.open();
  }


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
                       You already have full access to all the features of HomeFit, including the AI Trainer and Calorie Calculator. Enjoy your personalized workouts!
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
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
        <div className="container mx-auto max-w-2xl py-12">
             <Card className="shadow-2xl">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-primary text-primary-foreground p-4 rounded-full w-fit mb-4">
                        <Star className="h-10 w-10" />
                    </div>
                    <CardTitle className="font-headline text-4xl">HomeFit Premium</CardTitle>
                    <CardDescription className="text-lg">
                       Unlock your full potential with our AI-powered features.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-left space-y-4">
                    <p className="text-4xl font-bold text-center">₹99 <span className="text-lg font-normal text-muted-foreground">/ lifetime</span></p>
                    <ul className="space-y-3 text-muted-foreground">
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span><span className="font-semibold text-foreground">AI Personal Trainer:</span> Get custom 7-day workout plans.</span>
                        </li>
                         <li className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span><span className="font-semibold text-foreground">Calorie Calculator:</span> Advanced tracking and food lookup.</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span><span className="font-semibold text-foreground">Advanced Analytics:</span> Deeper insights into your progress.</span>
                        </li>
                        <li className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span><span className="font-semibold text-foreground">Priority Support:</span> Get faster help when you need it.</span>
                        </li>
                         <li className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span><span className="font-semibold text-foreground">One-Time Payment:</span> No recurring subscriptions.</span>
                        </li>
                    </ul>
                </CardContent>
                 <CardFooter>
                    <Button size="lg" className="w-full" onClick={handlePayment} disabled={isProcessing}>
                        {isProcessing ? <Loader2 className="animate-spin" /> : "Upgrade Now & Unlock All Features"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
        </>
    )
}
