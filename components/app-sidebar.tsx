import { Calendar, Home, PackageOpen, CirclePile, Search, Settings, Warehouse, PackageCheck, ArrowDownFromLine, HandGrab } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"

// Menu items.
const items = [
    {
        title: "Home",
        url: "/",
        icon: Home,
    },
    {
        title: "Inventory",
        url: "/Inventory",
        icon: Warehouse,
    },
    {
        title: "Incoming",
        url: "/Incoming",
        icon: PackageCheck,
    },
    {
        title: "Outgoing",
        url: "/Outgoing",
        icon: PackageOpen,
    },
    {
        title: "Transfer",
        url: "/Transfer",
        icon: ArrowDownFromLine,
    },
    {
        title: "Picking",
        url: "/Picking",
        icon: HandGrab,
    },
]

export function AppSidebar() {
    return (
        <Sidebar>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Chiyoda</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    )
}