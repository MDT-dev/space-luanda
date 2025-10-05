/* eslint-disable @typescript-eslint/no-unused-vars */
"use client"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import { BadgeCheck, Briefcase, Building2, ChevronDown, ClipboardCheck, ClipboardList, GraduationCap, Home, LocateIcon, LogOut, LucideIcon, MapPin, Settings, ShieldCheck, Users } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible"

type NavItem = {
    title: string
    href?: string
    icon?: LucideIcon
    items?: NavItem[]
}

const modules: NavItem[] = [
    { title: "Dashboard", icon: Home, href: "/" },

    {
        title: "Monitoramento",
        icon: LocateIcon,
        href: "/" 
    },

    {
        title: "Meus campos",
        icon: Building2,
         href: "/" 
    },

    {
        title: "Inspection",
        icon: ClipboardCheck,
        href: "/inspections",
    },

    {
        title: "Monitoramento",
        icon: Briefcase,
         href: "/" 
    },

    {
        title: "Configurações",
        icon: Settings,
        items: [
            { title: "Account Type", href: "/settings/account-type" },
            { title: "Currency", href: "/settings/currency" },
            { title: "Location", href: "/settings/location" },
            { title: "My Location", href: "/settings/my-location" },
            { title: "Partner", href: "/settings/partner" },
            { title: "Status", href: "/settings/status" },
            { title: "Title", href: "/settings/title" },
        ],
    },
]


// Render recursivo de nav com Collapsible
function MenuTree({ items, level = 0 }: { items: NavItem[]; level?: number }) {
    return (
        <>
            {items.map((item) => {
                const hasChildren = !!item.items?.length
                if (level === 0) {
                    // nível raiz
                    if (hasChildren) {
                        return (
                            <Collapsible key={item.title} className="group/collapsible">
                                <SidebarMenuItem>
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuButton tooltip={item.title}>
                                            {item.icon ? <item.icon /> : null}
                                            <span>{item.title}</span>
                                            <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                        </SidebarMenuButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <MenuTree items={item.items!} level={level + 1} />
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                        )
                    }
                    // folha no raiz
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton asChild tooltip={item.title}>
                                <a href={item.href || "#"}>
                                    {item.icon ? <item.icon /> : null}
                                    <span>{item.title}</span>
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    )
                } else {
                    // níveis abaixo do raiz
                    if (hasChildren) {
                        return (
                            <SidebarMenuSubItem key={item.title}>
                                <Collapsible className="group/collapsible w-full">
                                    <CollapsibleTrigger asChild>
                                        <SidebarMenuSubButton>
                                            {/* Ícones opcionais em subníveis */}
                                            {item.icon ? <item.icon /> : null}
                                            <span>{item.title}</span>
                                            <ChevronDown className="ml-auto size-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                                        </SidebarMenuSubButton>
                                    </CollapsibleTrigger>
                                    <CollapsibleContent>
                                        <SidebarMenuSub>
                                            <MenuTree items={item.items!} level={level + 1} />
                                        </SidebarMenuSub>
                                    </CollapsibleContent>
                                </Collapsible>
                            </SidebarMenuSubItem>
                        )
                    }
                    return (
                        <SidebarMenuSubItem key={item.title}>
                            <SidebarMenuSubButton asChild>
                                <a href={item.href || "#"}>
                                    <span>{item.title}</span>
                                </a>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                    )
                }
            })}
        </>
    )
}

export function AppSidebar() {

    const handleLogout = async () => {
        window.location.href = "/login"; // redireciona para login
    };
    return (
        <Sidebar
            side="left"            // try "right"
            variant="sidebar"      // try "inset" or "floating"
            collapsible="icon"     // try "offcanvas" or "none"
            className=" [--sidebar-background:194_70%_27%] [--sidebar-foreground:0_0%_98%] [--sidebar-accent:194_65%_22%] [--sidebar-accent-foreground:0_0%_98%] [--sidebar-border:194_35%_22%]"
        >
            <SidebarHeader>
                <SidebarMenu className="text-white">
                    <SidebarMenuItem className="">
                        <SidebarMenuButton variant="outline" size="lg" asChild>
                            <a href="/">
                                <Home />
                                <span>Agri TERRA</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="">
                <SidebarGroup>
                    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className="text-white">
                            <MenuTree items={modules} />
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter className="text-gray-50">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <a href="#">
                                <Settings />
                                <span>Account</span>
                            </a>
                        </SidebarMenuButton>
                        <SidebarMenuButton asChild>
                            <button onClick={handleLogout}>
                                <LogOut />
                                <span>Logout</span>
                            </button>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
