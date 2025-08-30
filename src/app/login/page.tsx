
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
import { HeartPulse, Loader2, CheckCircle, XCircle } from "lucide-react";
import { GenderSelectionDialog } from "@/components/auth/GenderSelectionDialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { User } from "@/lib/types";

const ALL_USERS_KEY = 'homefit_users';
const SIMULATED_VERIFICATION_CODE = "123456";

// Helper function to manage the list of all users in localStorage
const manageAllUsers = (userToAdd: User) => {
    try {
        const allUsersStr = localStorage.getItem(ALL_USERS_KEY);
        const allUsers: User[] = allUsersStr ? JSON.parse(allUsersStr) : [];
        
        const userIndex = allUsers.findIndex(u => u.email === userToAdd.email);

        if (userIndex > -1) {
            // Update existing user
            allUsers[userIndex] = { ...allUsers[userIndex], ...userToAdd };
        } else {
             // Add new user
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

// Regex to validate the general email format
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

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isCodeValid, setIsCodeValid] = useState<boolean | null>(null);

  const [activeTab, setActiveTab] = useState("login");
  const [isSignUpFlow, setIsSignUpFlow] = useState(false);
  const [showVerificationInput, setShowVerificationInput] = useState(false);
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


  const handleSuccessfulLogin = (isSignUp: boolean, loggedInUser: User) => {
    toast({
      title: isSignUp ? "Account Created" : "Login Successful",
      description: `Welcome back, ${loggedInUser.name || loggedInUser.email}!`,
    });
    
    setIsSignUpFlow(isSignUp);

    // If it's a new signup, add them to the master list immediately.
    if (isSignUp) {
        manageAllUsers(loggedInUser);
    }
    
    // If gender is missing, prompt for it. Otherwise, proceed.
    if (!loggedInUser.gender) {
       setShowGenderDialog(true);
    } else {
        router.replace(loggedInUser.isAdmin ? "/admin" : "/");
    }
  };
  
  const handleGenderSelect = (gender: "boy" | "girl") => {
    const updatedUser = updateUserSession({ gender }); // Update current user session
    setShowGenderDialog(false);

    if (updatedUser) {
        // Ensure the user with the new gender info is in the master list
        manageAllUsers(updatedUser);

        if (isSignUpFlow) {
            router.replace("/subscription");
        } else {
            router.replace(updatedUser.isAdmin ? "/admin" : "/");
        }
    } else {
      router.replace("/"); // Fallback
    }
  };
  
  const handleVerificationCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    setVerificationCode(code);
    if (code.length === 6) {
        if (code === SIMULATED_VERIFICATION_CODE) {
            setIsCodeValid(true);
            setTimeout(() => completeSignUp(), 1000);
        } else {
            setIsCodeValid(false);
        }
    } else {
        setIsCodeValid(null);
    }
  };

  const completeSignUp = () => {
    setIsLoading(true);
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
        handleSuccessfulLogin(true, result.user);
      } else {
        toast({
          variant: "destructive",
          title: "Sign Up Failed",
          description: result.message || "Could not sign you up. Please try again.",
        });
        setShowVerificationInput(false);
      }
  }

  const sendVerificationCode = () => {
    setIsLoading(true);
    setTimeout(() => {
        setIsLoading(false);
        setShowVerificationInput(true);
         toast({
            title: "Verification Code Sent",
            description: "A simulated verification code has been 'sent' to your email.",
         });
    }, 1000);
  }

  const handleSubmit = (isSignUp: boolean) => (e: React.FormEvent<HTMLFormElement>) => {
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

    // If it's a sign-up, just show the verification input
    if (isSignUp) {
        sendVerificationCode();
        return;
    }

    // Handle Login
    setIsLoading(true);
    setTimeout(() => {
      const result = login(email, {}); // No details needed for login
      setIsLoading(false);

      if (result.success && result.user) {
        handleSuccessfulLogin(false, result.user);
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: result.message || "Could not log you in. Please check your credentials.",
        });
      }
    }, 1000);
  };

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
            <CardTitle className="font-headline text-3xl">Welcome to HomeFit</CardTitle>
            <CardDescription>Your personal home fitness companion</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login" disabled={showVerificationInput}>Log In</TabsTrigger>
                <TabsTrigger value="signup" disabled={showVerificationInput}>Sign Up</TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="pt-4">
                 <form className="space-y-4" onSubmit={handleSubmit(false)}>
                    <div className="space-y-2">
                        <Label htmlFor="email-login">Email</Label>
                        <Input
                        id="email-login"
                        type="email"
                        placeholder="m@example.com"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password-login">Password</Label>
                        <Input
                        id="password-login"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Log In
                    </Button>
                    <Button variant="link" className="w-full" type="button" disabled={isLoading}>
                        Forgot password?
                    </Button>
                </form>
              </TabsContent>
              <TabsContent value="signup" className="pt-4">
                 {showVerificationInput ? (
                    <div className="space-y-4">
                        <div className="text-center">
                            <Label htmlFor="verification-code">Enter Verification Code</Label>
                            <p className="text-xs text-muted-foreground">Enter the 6-digit code. (Hint: it's 123456)</p>
                        </div>
                        <div className="relative">
                            <Input
                                id="verification-code"
                                type="text"
                                maxLength={6}
                                placeholder="123456"
                                value={verificationCode}
                                onChange={handleVerificationCodeChange}
                                className="text-center text-lg tracking-[0.5em]"
                                disabled={isLoading || isCodeValid === true}
                            />
                            {isCodeValid === true && (
                                <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500"/>
                            )}
                            {isCodeValid === false && (
                                <XCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-destructive"/>
                            )}
                        </div>
                         {isLoading && isCodeValid && <Loader2 className="mx-auto h-6 w-6 animate-spin" />}
                         <div className="flex justify-between gap-2">
                            <Button variant="link" onClick={() => setShowVerificationInput(false)} className="flex-1">
                                Back to Sign Up
                            </Button>
                            <Button variant="link" onClick={sendVerificationCode} disabled={isLoading} className="flex-1">
                                Send again
                            </Button>
                         </div>
                    </div>
                 ) : (
                    <form className="space-y-4" onSubmit={handleSubmit(true)}>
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
                 )}
              </TabsContent>
            </Tabs>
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

    