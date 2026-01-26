import {
  Calendar,
  Home,
  PackageOpen,
  CirclePile,
  Search,
  Settings,
  Warehouse,
  PackageCheck,
  ArrowDownFromLine,
  HandGrab,
  ChevronDown,
} from "lucide-react"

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

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Menu items with optional `children` for dropdowns
const items = [
  { 
    title: "Home", 
    url: "/", 
    icon: Home 
  },
  { 
    title: "Inventory", 
    url: "/Inventory", 
    icon: Warehouse 
  },
  { title: "Incoming", 
    url: "/Incoming", 
    icon: PackageCheck 
  },
  {
    title: "Outgoing",
    icon: PackageOpen,
    children: [
      { title: "Outgoing", url: "/Outgoing" },
      { title: "Ongoing", url: "/Ongoing" },
    ],
  },
  { 
    title: "Transfer", 
    url: "/Transfer", 
    icon: ArrowDownFromLine 
  },
  { 
    title: "Picking", 
    url: "/Picking", 
    icon: HandGrab 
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
              {items.map((item) =>
                item.children ? (
                  // Render dropdown if children exist
                  <SidebarMenuItem key={item.title}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <SidebarMenuButton className="w-full flex items-center gap-2">
                          <item.icon className="h-4 w-4" />
                          <span className="flex-1 text-left">{item.title}</span>
                          <ChevronDown className="h-4 w-4 opacity-60" />
                        </SidebarMenuButton>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent side="right" align="start" className="w-44">
                        <DropdownMenuLabel>{item.title}</DropdownMenuLabel>
                        <DropdownMenuSeparator />

                        {item.children.map((child) => (
                          <DropdownMenuItem key={child.title} asChild>
                            <a href={child.url}>{child.title}</a>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ) : (
                  // Render normal link if no children
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url} className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
