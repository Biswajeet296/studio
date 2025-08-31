
"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserSession } from '@/hooks/use-user-session';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import type { User } from '@/lib/types';


const ALL_USERS_KEY = 'homefit_users';

const manageAllUsers = (userToAdd: User) => {
    try {
        const allUsersStr = localStorage.getItem(ALL_USERS_KEY);
        const allUsers: User[] = allUsersStr ? JSON.parse(allUsersStr) : [];
        
        const userIndex = allUsers.findIndex(u => u.email === userToAdd.email);

        if (userIndex > -1) {
            allUsers[userIndex] = { ...allUsers[userIndex], ...userToAdd };
        } else {
            allUsers.push(userToAdd);
        }
        localStorage.setItem(ALL_USERS_KEY, JSON.stringify(allUsers));
    } catch (error) {
        console.error("Failed to update all users list in localStorage", error);
    }
};


export default function OTPForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useUserSession();
    const { toast } = useToast();
    const [otp, setOtp] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const email = searchParams.get('email');

    if (!email) {
        router.replace('/login');
        return null;
    }
    
    const handleSuccessfulLogin = (loggedInUser: User) => {
        toast({
            title: "Login Successful",
            description: `Welcome back, ${loggedInUser.name || loggedInUser.email}!`,
        });
        manageAllUsers(loggedInUser);
        router.replace(loggedInUser.isAdmin ? "/admin" : "/");
    };

    const handleVerify = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        if (otp.length !== 6 || !/^\d{6}$/.test(otp)) {
            toast({
                variant: 'destructive',
                title: 'Invalid OTP',
                description: 'Please enter a 6-digit OTP.'
            });
            return;
        }
        
        setIsLoading(true);
        setTimeout(() => {
            // Simulate OTP check - in a real app, this would be an API call
            const result = login(email, {}); // No details needed for login
            setIsLoading(false);

            if (result.success && result.user) {
              handleSuccessfulLogin(result.user);
            } else {
              toast({
                variant: "destructive",
                title: "Login Failed",
                description: result.message || "Could not log you in. Please try again.",
              });
              router.replace('/login');
            }
        }, 1000);
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">Enter Verification Code</CardTitle>
                    <CardDescription>A 6-digit code has been sent to <strong>{email}</strong>. Please enter it below to continue.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleVerify} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="otp">One-Time Password</Label>
                            <Input 
                                id="otp" 
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                placeholder="_ _ _ _ _ _"
                                maxLength={6}
                                required
                                disabled={isLoading}
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading ? <Loader2 className="animate-spin" /> : 'Verify'}
                        </Button>
                         <Button variant="link" className="w-full" type="button" onClick={() => {}} disabled={isLoading}>
                            Resend Code
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
