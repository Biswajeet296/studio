
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { useUserSession } from "@/hooks/use-user-session";
import { Button } from "@/components/ui/button";
import { HeartPulse, User, RefreshCw, UtensilsCrossed, Flame } from "lucide-react";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Header() {
    const { user } = useUserSession();
    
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
        <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" size="icon" asChild>
                <Link href="/calculator">
                    <UtensilsCrossed className="h-5 w-5" />
                    <span className="sr-only">Calculator</span>
                </Link>
            </Button>
            <Button variant="outline" size="icon" asChild className="relative">
                <Link href="/progress">
                    <Flame className="h-5 w-5" />
                    {user?.streak && user.streak > 0 && (
                        <Badge variant="destructive" className="absolute -top-1 -right-2 h-5 w-5 justify-center p-0">{user.streak}</Badge>
                    )}
                    <span className="sr-only">Streak</span>
                </Link>
            </Button>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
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
