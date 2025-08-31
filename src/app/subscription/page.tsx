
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
import { PartyPopper, Sparkles, Loader2, CheckCircle, Star, XCircle } from "lucide-react";
import Link from "next/link";
import Script from "next/script";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { TransactionIdDialog } from "@/components/subscription/TransactionIdDialog";


declare const Razorpay: any;

export default function SubscriptionPage() {
  const { user, loading, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTransactionDialog, setShowTransactionDialog] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login?redirect=/subscription');
    }
  }, [loading, user, router]);
  
  const grantPremiumAccess = () => {
    updateUserSession({ plan: 'premium' });
    toast({
        title: "Upgrade Successful!",
        description: "Welcome to HomeFit Premium. All features are now unlocked.",
    });
    router.push('/ai-trainer');
  };


  const handlePayment = async () => {
    if (!user) return;
    setIsProcessing(true);

    const options = {
        key: "rzp_live_RBeH8WFXws3ZBE", // Your new live key ID
        amount: "900", // amount in the smallest currency unit (9 INR)
        currency: "INR",
        name: "HomeFit Premium",
        description: "Monthly Subscription",
        image: "/logo.png", // Replace with your logo URL
        handler: function (response: any) {
            console.log("Payment successful", response);
            grantPremiumAccess();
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
  
  const handleTransactionIdSubmit = (transactionId: string) => {
    if (transactionId) {
        // In a real app, you'd verify this ID with your payment gateway.
        // For this demo, we'll grant access directly.
        grantPremiumAccess();
    }
    setShowTransactionDialog(false);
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
        <div className="container mx-auto max-w-4xl py-12">
            <div className="text-center mb-12">
                <h1 className="font-headline text-4xl font-bold">Choose Your Plan</h1>
                <p className="text-muted-foreground mt-2">Upgrade to unlock the full power of AI-driven fitness.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                 <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-3xl">Free</CardTitle>
                        <CardDescription>
                        Get started with the essentials.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-left space-y-4">
                        <p className="text-4xl font-bold text-center">₹0 <span className="text-lg font-normal text-muted-foreground">/ month</span></p>
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>Access to all workout categories</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>Track your progress</span>
                            </li>
                             <li className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>Profile customization</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <XCircle className="w-5 h-5 text-destructive" />
                                <span>AI Personal Trainer</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <XCircle className="w-5 h-5 text-destructive" />
                                <span>Calorie Calculator & Food Lookup</span>
                            </li>
                        </ul>
                    </CardContent>
                     <CardFooter>
                        <Button size="lg" className="w-full" disabled>
                            Your Current Plan
                        </Button>
                    </CardFooter>
                </Card>
                 <Card className="shadow-2xl border-primary border-2">
                    <CardHeader className="text-center">
                        <div className="mx-auto bg-primary text-primary-foreground p-3 rounded-full w-fit mb-4">
                            <Star className="h-8 w-8" />
                        </div>
                        <CardTitle className="font-headline text-3xl">Premium</CardTitle>
                        <CardDescription>
                        Unlock your full potential.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-left space-y-4">
                        <p className="text-4xl font-bold text-center">₹9 <span className="text-lg font-normal text-muted-foreground">/ month</span></p>
                        <ul className="space-y-3 text-muted-foreground">
                             <li className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>All features from the Free plan</span>
                            </li>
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
                                <span>Priority Support</span>
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button size="lg" className="w-full" onClick={handlePayment} disabled={isProcessing}>
                            {isProcessing ? <Loader2 className="animate-spin" /> : "Upgrade Now"}
                        </Button>
                        <Button size="sm" variant="link" className="w-full" onClick={() => setShowTransactionDialog(true)}>
                            I already completed the payment
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
        <TransactionIdDialog 
            isOpen={showTransactionDialog}
            onOpenChange={setShowTransactionDialog}
            onSubmit={handleTransactionIdSubmit}
        />
        </>
    )
}
