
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
  Rocket,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUserSession } from "@/hooks/use-user-session";
import { useSidebar } from "@/components/ui/sidebar";

const menuItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/progress", label: "Progress", icon: LineChart },
  { href: "/music", label: "Music", icon: Music },
  { href: "/ai-trainer", label: "AI Trainer", icon: Bot },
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
    if (loading) return false;
    if (item.adminOnly) return isAdmin;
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
          {visibleMenuItems.map(({ href, label, icon: Icon }) => (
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
        </SidebarMenu>
         {!loading && user && user.plan === 'basic' && !isAdmin && (
            <div className="p-4">
                 <div className="p-4 rounded-lg bg-accent/20 border border-accent/50">
                    <div className="flex items-center gap-2 mb-2">
                        <Rocket className="w-5 h-5 text-accent" />
                        <h3 className="font-headline text-lg text-accent">Go Premium</h3>
                    </div>
                    <p className="text-sm text-accent/80 mb-4">Unlock the AI Trainer and get personalized workout plans!</p>
                    <Button asChild size="sm" className="w-full">
                        <Link href="/subscription">Upgrade</Link>
                    </Button>
                </div>
            </div>
        )}
      </SidebarContent>
      <SidebarFooter className="p-2 border-t border-sidebar-border">
         {loading ? null : user ? (
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={user.email} className="justify-start">
                    <User />
                    <span className="truncate">{user.email}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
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
