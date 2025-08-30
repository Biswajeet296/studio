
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

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showGenderDialog, setShowGenderDialog] = useState(false);
  const { login, updateUserSession, user } = useUserSession();
  const router = useRouter();
  const { toast } = useToast();

  const handleSuccessfulLogin = () => {
    toast({
      title: "Login Successful",
      description: `Welcome back, ${email}!`,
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
    const updatedUser = updateUserSession({ gender });
    setShowGenderDialog(false);

    // After gender selection, decide where to go.
    // If they don't have a subscription, send them to the subscription page.
    if (updatedUser) {
       if (updatedUser.isAdmin) {
         router.push("/admin");
       } else if (!updatedUser.subscription) {
         router.push("/subscription");
       } else {
         router.push("/");
       }
    } else {
      router.push("/"); // Fallback
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // In a real app, you'd validate credentials against a backend.
    // Here, we just simulate it.
    setTimeout(() => {
      const result = login(email);
      setIsLoading(false);
      if (result.success) {
        handleSuccessfulLogin();
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: "Could not log you in. Please try again.",
        });
      }
    }, 1000);
  };

  return (
    <>
      <div className="flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <HeartPulse className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="font-headline text-3xl">Welcome Back!</CardTitle>
            <CardDescription>Log in to your HomeFit account</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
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
