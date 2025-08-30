
"use client";

import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Crown, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const plans = [
    {
        name: 'Basic',
        price: '₹9',
        priceUnit: 'month',
        description: 'Get started with our essential features to kickstart your fitness journey.',
        features: [
            'Access to all workout routines',
            'Track your progress',
            'Music integration',
        ],
        isPremium: false,
        id: 'basic'
    },
    {
        name: 'Premium',
        price: '₹29',
        priceUnit: 'month',
        description: 'Unlock your full potential with personalized AI coaching and advanced features.',
        features: [
            'All features from the Basic plan',
            'Personalized AI Coach',
            'Custom diet plans',
            'Priority support',
        ],
        isPremium: true,
        id: 'premium'
    }
];

export default function SubscriptionPage() {
    const { user, updateUserSession, loading } = useUserSession();
    const router = useRouter();
    const { toast } = useToast();

    const handleSelectPlan = (planId: 'basic' | 'premium') => {
        updateUserSession({ subscription: planId });
        toast({
            title: "Plan Updated!",
            description: `You are now on the ${planId} plan.`,
        });
        router.push('/');
    };

    if (loading) {
        return null; // Or a loading spinner
    }

    return (
        <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold">Choose Your Plan</h1>
                <p className="text-muted-foreground mt-4 text-lg">Select the perfect plan to help you achieve your fitness goals.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {plans.map((plan) => (
                    <Card key={plan.name} className={`flex flex-col ${plan.isPremium ? 'border-primary shadow-lg' : ''}`}>
                         {plan.isPremium && (
                            <div className="py-2 px-4 bg-primary text-primary-foreground text-center font-semibold rounded-t-lg">
                                Most Popular
                            </div>
                        )}
                        <CardHeader className="text-center">
                            <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                            <div className="flex items-baseline justify-center gap-1">
                                <span className="text-4xl font-bold">{plan.price}</span>
                                <span className="text-muted-foreground">/ {plan.priceUnit}</span>
                            </div>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <ul className="space-y-4">
                                {plan.features.map((feature, index) => (
                                    <li key={index} className="flex items-start">
                                        <div className="bg-green-500 rounded-full p-1 mr-3 mt-1">
                                            <Check className="h-4 w-4 text-white" />
                                        </div>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button 
                                className="w-full" 
                                variant={plan.isPremium ? 'default' : 'outline'}
                                onClick={() => handleSelectPlan(plan.id as 'basic' | 'premium')}
                                disabled={user?.subscription === plan.id}
                            >
                                {user?.subscription === plan.id ? 'Current Plan' : 'Select Plan'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
