
"use client";

import { AppSidebar } from '@/components/shared/AppSidebar';
import { Header } from '@/components/shared/Header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { Toaster } from "@/components/ui/toaster";
import { useUserSession } from '@/hooks/use-user-session';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';


function AppInitializer({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUserSession();
  const router = useRouter();
  const pathname = usePathname();

  const isPublicPath = [
      '/login', 
      '/signup', 
      '/auth/callback', 
      '/auth/verify', 
      '/auth/forgot-password'
    ].includes(pathname);


  useEffect(() => {
    if (!loading && !user && !isPublicPath) {
      router.replace('/login');
    }
  }, [user, loading, pathname, router, isPublicPath]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (isPublicPath) {
    return <>{children}</>;
  }
  
  if (!user) {
    // This state can occur briefly during redirection, so we show a loader.
     return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 bg-secondary/50">
          {children}
        </main>
      </SidebarInset>
    </>
  );
}


export function AppProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
        <AppInitializer>
        {children}
        </AppInitializer>
        <Toaster />
    </SidebarProvider>
  );
}
