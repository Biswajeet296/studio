
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { HeartPulse, Loader2 } from "lucide-react";
import { GenderSelectionDialog } from "@/components/auth/GenderSelectionDialog";
import type { User } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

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

const allowedDomains = [
  "@gmail.com",
  "@outlook.com",
  "@hotmail.com",
  "@icloud.com",
  "@me.com",
  "@mac.com",
];

const emailFormatRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = (email: string): { isValid: boolean; message: string } => {
    if (!emailFormatRegex.test(email)) {
        return { isValid: false, message: "Please enter a valid email address format." };
    }
    const isDomainAllowed = allowedDomains.some(domain => email.endsWith(domain));
    if (!isDomainAllowed) {
        return { isValid: false, message: "Please use an official email provider (Google, Apple, Microsoft)." };
    }
    return { isValid: true, message: "" };
}

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [showGenderDialog, setShowGenderDialog] = useState(false);
  const { login, updateUserSession, user, loading } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && user) {
      router.replace(user.isAdmin ? "/admin" : "/");
    }
  }, [user, loading, router]);


  const handleSuccessfulSignUp = (loggedInUser: User) => {
    toast({
      title: "Account Created",
      description: `Welcome, ${loggedInUser.name || loggedInUser.email}!`,
    });
    
    manageAllUsers(loggedInUser);
    
    if (!loggedInUser.gender) {
       setShowGenderDialog(true);
    } else {
        router.replace("/subscription");
    }
  };
  
  const handleGenderSelect = (gender: "boy" | "girl") => {
    const updatedUser = updateUserSession({ gender });
    setShowGenderDialog(false);

    if (updatedUser) {
        manageAllUsers(updatedUser);
        router.replace("/subscription");
    } else {
      router.replace("/"); // Fallback
    }
  };
  
  const handleSignUpSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
        toast({
            variant: "destructive",
            title: "Invalid Email",
            description: emailValidation.message,
        });
        return;
    }
    
    setIsLoading(true);

    setTimeout(() => {
      const userDetails = { 
        name, 
        age: parseInt(age) || undefined, 
        weight: parseInt(weight) || undefined, 
        height: parseInt(height) || undefined,
        plan: 'free',
        equipment: ['bodyweight']
      } as Partial<User>;
      
      const result = login(email, userDetails);
      setIsLoading(false);

      if (result.success && result.user) {
        handleSuccessfulSignUp(result.user);
      } else {
        toast({
          variant: "destructive",
          title: "Sign Up Failed",
          description: result.message || "Could not sign you up. Please try again.",
        });
      }
    }, 1000);
  };

  const handleSocialLogin = (provider: 'google' | 'apple') => {
      setIsLoading(true);
      let socialEmail: string, socialName: string;

      if (provider === 'google') {
          socialEmail = 'user@gmail.com';
          socialName = 'Google User';
      } else {
          socialEmail = 'user@icloud.com';
          socialName = 'Apple User';
      }

      setTimeout(() => {
          const result = login(socialEmail, { name: socialName, plan: 'free', equipment: ['bodyweight'] });
          setIsLoading(false);

          if (result.success && result.user) {
            handleSuccessfulSignUp(result.user);
          } else {
             toast({
              variant: "destructive",
              title: "Sign up Failed",
              description: `Could not sign you up with ${provider}. Please try again.`,
            });
          }
      }, 1000);
  }

  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-center min-h-screen py-12">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <HeartPulse className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Create an Account</CardTitle>
            <CardDescription>Join HomeFit and start your fitness journey today.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSignUpSubmit}>
                <div className="space-y-2">
                    <Label htmlFor="name-signup">Name</Label>
                    <Input id="name-signup" placeholder="John Doe" required value={name} onChange={e => setName(e.target.value)} disabled={isLoading} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="age-signup">Age</Label>
                        <Input id="age-signup" type="number" placeholder="25" required value={age} onChange={e => setAge(e.target.value)} disabled={isLoading} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="weight-signup">Weight (kg)</Label>
                        <Input id="weight-signup" type="number" placeholder="70" required value={weight} onChange={e => setWeight(e.target.value)} disabled={isLoading} />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="height-signup">Height (cm)</Label>
                    <Input id="height-signup" type="number" placeholder="180" required value={height} onChange={e => setHeight(e.target.value)} disabled={isLoading} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email-signup">Email</Label>
                    <Input
                    id="email-signup"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password-signup">Password</Label>
                    <Input
                    id="password-signup"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                    />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Account
                </Button>
            </form>
            <Separator className="my-6" />
            <div className="space-y-4">
                <Button variant="outline" className="w-full" onClick={() => handleSocialLogin('google')} disabled={isLoading}>
                   <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5"><title>Google</title><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.48 1.68-4.34 1.68-3.64 0-6.58-3.05-6.58-6.8s2.94-6.8 6.58-6.8c1.96 0 3.37.79 4.34 1.73l2.55-2.55C17.43 3.92 15.11 3 12.48 3 7.56 3 3.28 6.64 3.28 11.4s4.28 8.4 9.2 8.4c2.73 0 4.88-1.02 6.58-2.62 1.77-1.68 2.33-4.29 2.33-6.22 0-.58-.05-.96-.12-1.32H12.48z"/></svg>
                    Sign Up with Google
                </Button>
                <Button variant="outline" className="w-full" onClick={() => handleSocialLogin('apple')} disabled={isLoading}>
                    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5"><title>Apple</title><path d="M12 2.032c-.08 0-.16.004-.239.008-.628.036-1.22.212-1.748.512-1.12.636-2.016 1.8-2.524 2.992-.544 1.284-.66 2.768-.328 4.192.36 1.54.984 2.928 1.836 4.024.48.624.968 1.22 1.56 1.732.596.5.984.74 1.424.74.444 0 .824-.24 1.424-.74.592-.512 1.08-1.108 1.56-1.732.852-1.1 1.476-2.484 1.836-4.024.332-1.424.216-2.908-.328-4.192-.508-1.192-1.404-2.356-2.524-2.992-.528-.3-1.12-.476-1.748-.512C12.16 2.036 12.08 2.032 12 2.032m5.012 3.612c.11.372.176.756.2 1.144.032 1.472-.36 2.952-1.072 4.2-.44.756-.992 1.44-1.628 2.04-.552.516-1.152.96-1.808 1.28-.12.06-.24.116-.36.176.04-.004.08-.008.12-.012.008 0 .016-.004.024-.004.04 0 .08.004.12.004.68 0 1.344-.364 1.944-.988.64-.664 1.184-1.448 1.592-2.324.84-1.792 1.116-3.86.684-5.712-.008-.032-.016-.064-.024-.096m-5.388-.3c.48-.264.972-.4 1.464-.4.172 0 .344.02.512.06-.48.332-.932.744-1.328 1.228-.44.524-.816 1.1-1.084 1.716-.2.456-.344.936-.424 1.44-.06.38-.088.764-.088 1.152 0 .48.04.952.12 1.416.088.496.236 1 .444 1.484.28.64.648 1.228 1.084 1.728.432.504.916.924 1.44 1.248.064.04.128.08.192.12-.04.004-.08.008-.12.012a.097.097 0 0 1-.024.004c-.04 0-.08-.004-.12-.004-.68 0-1.344-.364-1.944-.988-.64-.664-1.184-1.448-1.592-2.324-.84-1.792-1.116-3.86-.684-5.712.164-.7.468-1.36.88-1.944M4.74 13.92c.768.972 1.724 1.736 2.82 2.148.516.192 1.048.312 1.592.36.328.032.656.048.988.048.088 0 .176 0 .264-.004a.208.208 0 0 0 .108-.02c.08-.02.16-.044.236-.072.012-.004.024-.008.036-.012.012-.004.024-.008.036-.012.72-.216 1.392-.6 1.96-1.1.564-.5.98-1.028 1.24-1.544.224-.44.384-.9.48-1.368.12-.576.152-1.176.088-1.78-.06-.528-.184-1.048-.364-1.552-.24-.688-.56-1.344-.948-1.944a1.76 1.76 0 0 0-.156-.224c-.012-.016-.024-.032-.036-.048l-.004-.004a1.292 1.292 0 0 0-.036-.04c-.016-.016-.028-.032-.044-.048-.008-.008-.016-.016-.024-.024a.788.788 0 0 0-.064-.064.16.16 0 0 0-.012-.012c-.44-.312-.92-.54-1.424-.68-.504-.14-1.02-.208-1.536-.208-.088 0-.176 0-.264.004a1.64 1.64 0 0 0-.216.024c-.028.008-.056.012-.084.02-.02.004-.04.012-.06.016-.048.012-.096.028-.144.048-.744.288-1.4.764-1.928 1.384-.564.656-.964 1.44-1.156 2.304-.208.92-.164 1.888.136 2.768"/></svg>
                    Sign Up with Apple
                </Button>
            </div>
             <div className="mt-6 text-center text-sm">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                    Log In
                </Link>
            </div>
          </CardContent>
        </Card>
      </div>
      <GenderSelectionDialog 
        isOpen={showGenderDialog}
        onSelectGender={handleGenderSelect}
      />
    </>
  );
}

    