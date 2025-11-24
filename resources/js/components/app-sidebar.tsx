import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { 
    LayoutGrid, 
    AlertTriangle, 
    Plus, 
    List, 
    Clock, 
    CheckCircle,
    FileText,
    Users,
    BookOpen,
    Folder
} from 'lucide-react';
import AppLogo from './app-logo';

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/armends198/incident-reporter.git',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage().props as any;
    const isAdmin = auth?.user?.role === 'admin';

    // Build nav items based on role
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: '/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Create Incident',
            href: '/incidents/create',
            icon: Plus,
        },
        {
            title: 'My Incidents',
            href: '/my-incidents',
            icon: AlertTriangle,
        },
        {
            title: 'All Incidents',
            href: '/incidents',
            icon: List,
        },
        {
            title: 'Pending',
            href: '/pending-incidents',
            icon: Clock,
        },
        {
            title: 'Resolved',
            href: '/resolved-incidents',
            icon: CheckCircle,
        },
        {
            title: 'Reports',
            href: '/reports',
            icon: FileText,
        },
    ];

    // Add Users link only for admin
    if (isAdmin) {
        mainNavItems.push({
            title: 'Users',
            href: '/users',
            icon: Users,
        });
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>
            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}