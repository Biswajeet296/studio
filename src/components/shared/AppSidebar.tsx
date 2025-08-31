
"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import {
  Home,
  Dumbbell,
  LineChart,
  Shield,
  User,
  HeartPulse,
  LogOut,
  LogIn,
  Music,
  Bot,
  LifeBuoy,
  UtensilsCrossed,
  Star,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { useSidebar } from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/progress", label: "Progress", icon: LineChart },
  { href: "/calculator", label: "Calculator", icon: UtensilsCrossed },
  { href: "/ai-trainer", label: "AI Trainer", icon: Bot, premium: true },
  { href: "/subscription", label: "Upgrade", icon: Star, premium: false },
  { href: "/music", label: "Music", icon: Music },
  { href: "/profile", label: "Profile", icon: User },
  { href: "/support", label: "Support", icon: LifeBuoy },
  { href: "/admin", label: "Admin", icon: Shield, adminOnly: true },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state } = useSidebar();
  const { user, logout, isAdmin, loading } = useUserSession();

  const isActive = (href: string) => {
    return pathname === href;
  };
  
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const visibleMenuItems = menuItems.filter(item => {
    if (loading || !user) return false;
    if (item.adminOnly) return isAdmin;
    // Show "Upgrade" only if user is NOT premium
    if (item.premium === false) return user.plan !== 'premium';
    // Show "AI Trainer" only if user IS premium
    if (item.premium === true) return user.plan === 'premium';
    return true;
  });

  // Specific handling for AI trainer to show it but with different link/purpose for free users
  const aiTrainerItem = menuItems.find(item => item.href === '/ai-trainer')!;
  const showAiTrainerLink = user && user.plan !== 'premium';

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="w-8 h-8 text-primary" />
          <h1
            className={`font-headline text-2xl font-bold text-primary transition-opacity duration-200 ${
              state === "collapsed" ? "opacity-0" : "opacity-100"
            }`}
          >
            HomeFit
          </h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {user && menuItems.map(({ href, label, icon: Icon, adminOnly, premium }) => {
            if (adminOnly && !isAdmin) return null;
            if (premium === false && user.plan === 'premium') return null; // Hide upgrade if premium
            
            const isAiTrainer = href === '/ai-trainer';
            const effectiveHref = isAiTrainer && user.plan !== 'premium' ? '/subscription' : href;

            return (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  as={Link}
                  href={effectiveHref}
                  isActive={isActive(href)}
                  tooltip={label}
                >
                  <Icon />
                  <span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          }).filter(Boolean)}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t border-sidebar-border">
         {loading ? null : user ? (
           <SidebarMenu>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip="Logout" onClick={handleLogout}>
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        ) : (
          <SidebarMenuButton as={Link} href="/login" tooltip="Login">
            <LogIn />
            <span>Login</span>
          </SidebarMenuButton>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
