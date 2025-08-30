
"use client";

import { useState } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showGenderDialog, setShowGenderDialog] = useState(false);
  const { login, updateUserSession } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const handleSuccessfulLogin = (isSignUp: boolean) => {
    toast({
      title: isSignUp ? "Account Created" : "Login Successful",
      description: `Welcome, ${email}!`,
    });
    // Check if gender is already set
    const currentUser = JSON.parse(localStorage.getItem('homefit_user_session') || '{}');
    if (currentUser.gender) {
       router.push(currentUser.isAdmin ? "/admin" : "/");
    } else {
       setShowGenderDialog(true);
    }
  };
  
  const handleGenderSelect = (gender: "boy" | "girl") => {
    const updatedUser = updateUserSession({ gender, plan: 'free' });
    setShowGenderDialog(false);

    if (updatedUser) {
       if (updatedUser.isAdmin) {
         router.push("/admin");
       } else {
         router.push("/");
       }
    } else {
      router.push("/"); // Fallback
    }
  };

  const handleSubmit = (isSignUp: boolean) => (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // In a real app, you'd validate credentials against a backend.
    // Here, we just simulate it.
    setTimeout(() => {
      const result = login(email);
      setIsLoading(false);
      if (result.success) {
        handleSuccessfulLogin(isSignUp);
      } else {
        toast({
          variant: "destructive",
          title: "Action Failed",
          description: "Could not sign you up or log you in. Please try again.",
        });
      }
    }, 1000);
  };

  const formContent = (isSignUp: boolean) => (
    <form className="space-y-4" onSubmit={handleSubmit(isSignUp)}>
      <div className="space-y-2">
        <Label htmlFor={`email-${isSignUp ? 'signup' : 'login'}`}>Email</Label>
        <Input
          id={`email-${isSignUp ? 'signup' : 'login'}`}
          type="email"
          placeholder="m@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`password-${isSignUp ? 'signup' : 'login'}`}>Password</Label>
        <Input
          id={`password-${isSignUp ? 'signup' : 'login'}`}
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
        />
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isSignUp ? "Create Account" : "Log In"}
      </Button>
       {!isSignUp && <Button variant="link" className="w-full" type="button" disabled={isLoading}>
        Forgot password?
      </Button>}
    </form>
  );

  return (
    <>
      <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <HeartPulse className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Welcome to HomeFit</CardTitle>
            <CardDescription>Your personal home fitness companion</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Log In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="pt-4">
                {formContent(false)}
              </TabsContent>
              <TabsContent value="signup" className="pt-4">
                {formContent(true)}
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
