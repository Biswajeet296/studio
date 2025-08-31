
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import { HeartPulse, User, RefreshCw, Star, Flame } from "lucide-react";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Header() {
    const { user } = useUserSession();
    const isPremium = user?.plan === 'premium';
    
    const handleRefresh = () => {
      window.location.reload();
    }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
        <div className="md:hidden">
          <SidebarTrigger />
        </div>
        <Link href="/" className="hidden items-center gap-2 md:flex">
          <HeartPulse className="w-8 h-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-primary">
            HomeFit
          </h1>
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-end gap-2">
        {user && !isPremium && (
             <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground animate-in fade-in-50">
                <Link href="/premium">
                    <Star className="mr-2 h-4 w-4" />
                    <span>Upgrade to Premium</span>
                </Link>
            </Button>
        )}
      </div>

      <div className="ml-4 flex items-center gap-4">
        {user && user.streak && user.streak > 0 && (
            <div className="flex items-center gap-1.5 bg-secondary text-secondary-foreground font-semibold py-1.5 px-3 rounded-full text-sm">
                <Flame className="w-5 h-5 text-orange-500" />
                <span>{user.streak}</span>
            </div>
        )}
        <ThemeToggleButton />
        {user && (
          <Button variant="outline" size="icon" asChild>
              <Link href="/profile">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Profile</span>
              </Link>
          </Button>
        )}
        <Button variant="outline" size="icon" onClick={handleRefresh}>
            <RefreshCw className="h-5 w-5" />
            <span className="sr-only">Refresh Page</span>
        </Button>
      </div>
    </header>
  );
}
