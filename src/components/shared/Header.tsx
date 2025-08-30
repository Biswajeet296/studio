"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";

export function Header() {
    const pathname = usePathname();
    const getTitle = () => {
        if (pathname === '/') return 'Dashboard';
        const name = pathname.split('/')[1];
        if (!name) return 'HomeFit';
        return name.charAt(0).toUpperCase() + name.slice(1);
    }
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="font-headline text-2xl font-semibold">{getTitle()}</h1>
    </header>
  );
}
