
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
  CalendarCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { useSidebar } from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/plan", label: "Continuous Plan", icon: CalendarCheck },
  { href: "/progress", label: "Progress", icon: LineChart },
  { href: "/calculator", label: "Calculator", icon: UtensilsCrossed, premium: true },
  { href: "/ai-trainer", label: "AI Trainer", icon: Bot, premium: true },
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
  const isPremium = user?.plan === 'premium';

  const isActive = (href: string) => {
    return pathname === href;
  };
  
  const handleLogout = () => {
    logout();
    router.push('/login');
  };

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
            if (premium && !isPremium) return null;

            return (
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
            );
          })}
           {user && !isPremium && (
              <SidebarMenuItem>
                <SidebarMenuButton
                  as={Link}
                  href="/premium"
                  isActive={isActive("/premium")}
                  tooltip="Upgrade"
                  className="!bg-accent/20 !text-accent-foreground hover:!bg-accent/30"
                >
                  <Star />
                  <span>Upgrade</span>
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
