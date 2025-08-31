
"use client";

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUserSession } from '@/hooks/use-user-session';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { User } from '@/lib/types';

const ALL_USERS_KEY = 'homefit_users';

const manageAllUsers = (userToAdd: User) => {
    try {
        const allUsersStr = localStorage.getItem(ALL_USERS_KEY);
        const allUsers: User[] = allUsersStr ? JSON.parse(allUsersStr) : [];
        const userIndex = allUsers.findIndex(u => u.email === userToAdd.email);

        if (userIndex > -1) {
            // If user exists, don't overwrite their createdAt time or plan
            const existingUser = allUsers[userIndex];
            allUsers[userIndex] = { ...existingUser, ...userToAdd };
        } else {
            // New user, add createdAt time
            allUsers.push({ ...userToAdd, createdAt: new Date().toISOString() });
        }
        localStorage.setItem(ALL_USERS_KEY, JSON.stringify(allUsers));
    } catch (error) {
        console.error("Failed to update all users list in localStorage", error);
    }
};


export function AuthCallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { login } = useUserSession();
    const { toast } = useToast();

    useEffect(() => {
        const provider = searchParams.get('provider');
        const isSignUp = searchParams.get('isSignUp') === 'true';

        if (provider) {
            let socialEmail: string, socialName: string;

            if (provider === 'google') {
                socialEmail = 'user@gmail.com';
                socialName = 'Google User';
            } else {
                socialEmail = 'user@icloud.com';
                socialName = 'Apple User';
            }
            
            const details = isSignUp ? { name: socialName, plan: 'free' as const, equipment: ['bodyweight'] } : {};

            const result = login(socialEmail, details);

            if (result.success && result.user) {
                toast({
                    title: isSignUp ? "Account Created" : "Login Successful",
                    description: `Welcome, ${result.user.name}!`,
                });
                manageAllUsers(result.user);
                router.replace('/');
            } else {
                toast({
                    variant: "destructive",
                    title: "Authentication Failed",
                    description: result.message || "Could not complete authentication. Please try again.",
                });
                router.replace(isSignUp ? '/signup' : '/login');
            }
        } else {
             toast({
                variant: "destructive",
                title: "Error",
                description: "Authentication provider not specified.",
            });
            router.replace('/login');
        }

    }, [searchParams, login, router, toast]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Completing authentication, please wait...</p>
        </div>
    );
}
