'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Clock,
  HeartPulse,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
  HelpCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/firebase';

const menuItems = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/schedulers', label: 'Schedulers', icon: Clock },
  { href: '/dashboard/monitors', label: 'Monitors', icon: HeartPulse },
  { href: '/dashboard/teams', label: 'Teams', icon: Users },
];

const bottomMenuItems = [
  { href: '/dashboard/account', label: 'Account', icon: Settings },
  { href: '/dashboard/support', label: 'Support', icon: HelpCircle },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const auth = useAuth();

  const handleSignOut = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <SidebarContent>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span className="font-semibold text-lg group-data-[collapsible=icon]:hidden">CronGuardian</span>
        </Link>
      </SidebarHeader>
      <SidebarMenu className="flex-1">
        <SidebarGroup>
          <SidebarGroupLabel>Primary</SidebarGroupLabel>
          {menuItems.map(({ href, label, icon }) => (
            <SidebarMenuItem key={href}>
              <Link href={href} passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === href}
                  icon={icon}
                  tooltip={{ children: label }}
                >
                  <span>{label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarGroup>
      </SidebarMenu>
      <SidebarFooter className="mt-auto">
        <SidebarMenu>
          {bottomMenuItems.map(({ href, label, icon }) => (
             <SidebarMenuItem key={href}>
               <Link href={href} passHref>
                 <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(href)}
                    icon={icon}
                    tooltip={{ children: label }}
                 >
                   <span>{label}</span>
                 </SidebarMenuButton>
               </Link>
             </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleSignOut} icon={LogOut} tooltip={{ children: 'Sign Out' }}>
              Sign Out
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </SidebarContent>
  );
}
