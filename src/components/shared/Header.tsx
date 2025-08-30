
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { useUserSession } from "@/hooks/use-user-session";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HeartPulse, User, Sparkles } from "lucide-react";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";
import Link from "next/link";

export function Header() {
    const { user, updateUserSession } = useUserSession();

    const handleGenderChange = (gender: string) => {
      if (gender === 'boy' || gender === 'girl') {
        updateUserSession({ gender });
      }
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

      <div className="ml-auto flex items-center gap-2">
        {user && user.plan === 'free' && (
          <Button asChild>
            <Link href="/subscription">
              <Sparkles className="mr-2 h-4 w-4" />
              Upgrade
            </Link>
          </Button>
        )}
        <ThemeToggleButton />
        {user && (
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">Select Gender</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Select Gender</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={user.gender} onValueChange={handleGenderChange}>
                <DropdownMenuRadioItem value="boy">Male</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="girl">Female</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  );
}
