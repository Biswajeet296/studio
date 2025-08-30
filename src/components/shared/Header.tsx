
"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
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
import { User } from "lucide-react";
import { ThemeToggleButton } from "@/components/theme/ThemeToggleButton";

export function Header() {
    const pathname = usePathname();
    const { user, updateUserSession } = useUserSession();

    const getTitle = () => {
        if (pathname === '/') return 'Dashboard';
        if (pathname === '/ai-trainer') return 'AI Trainer';
        const name = pathname.split('/')[1];
        if (!name) return 'HomeFit';
        return name.charAt(0).toUpperCase() + name.slice(1);
    }

    const handleGenderChange = (gender: string) => {
      if (gender === 'boy' || gender === 'girl') {
        updateUserSession({ gender });
      }
    }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="font-headline text-2xl font-semibold">{getTitle()}</h1>
      <div className="ml-auto flex items-center gap-2">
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
