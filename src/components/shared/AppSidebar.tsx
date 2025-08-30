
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
  Sparkles,
  LifeBuoy,
  UtensilsCrossed,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { useSidebar } from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/ai-trainer", label: "AI Trainer", icon: Bot, premiumOnly: true },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/progress", label: "Progress", icon: LineChart },
  { href: "/calculator", label: "Calculator", icon: UtensilsCrossed },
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
    if (loading || !user) return false; // Don't show menu items if loading or logged out
    if (item.adminOnly) return isAdmin;
    if (item.premiumOnly) return user.plan === 'premium';
    return true;
  });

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
          {user && visibleMenuItems.map(({ href, label, icon: Icon }) => (
            <SidebarMenuItem key={href}>
              <SidebarMenuButton
                as={Link}
                href={href}
                isActive={isActive(href)}
                tooltip={label}
              >
                <Icon />
                <span>{label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
           {user && user.plan === 'free' && (
            <SidebarMenuItem>
                <SidebarMenuButton
                    as={Link}
                    href="/subscription"
                    isActive={isActive('/subscription')}
                    tooltip="Upgrade"
                    className="!bg-accent !text-accent-foreground hover:!bg-accent/90"
                >
                    <Sparkles />
                    <span>Upgrade Plan</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           )}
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
