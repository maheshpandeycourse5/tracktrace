"use client";

import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboardIcon, type LucideIcon } from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  const { isMobile } = useSidebar();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {items.map((item) => {
        // Ensure both pathname and item.url start with '/'
        const itemUrl = item.url.startsWith("/") ? item.url : "/" + item.url;
        const isActive = pathname === itemUrl;

        return (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              className="data-[active=true]:text-black data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground text-sidebar-accent rounded-sm w-[85%] mb-[5px]"
              style={
                isActive
                  ? {
                      background:
                        "linear-gradient(90deg, #D3A435 0%, #E9CB13 50%, #F4DF03 100%)",
                      color: "#000",
                    }
                  : undefined
              }
              onClick={() => router.push(itemUrl)}
              isActive={isActive}
            >
              {item.icon ? <item.icon /> : <LayoutDashboardIcon />}
              {item.title}
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}
