import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";

import { NavMain } from "@/components/nav-main";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Logo from "./Icons/Logo";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Summary",
      url: "summary",
    },
    {
      title: "Dashboard",
      url: "dashboard",
    },
    {
      title: "Execution",
      url: "execution",
    },
    {
      title: "Monitoring",
      url: "monitoring",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="bg-black">
        <Logo size={200} />
      </SidebarHeader>
      <SidebarContent className="bg-black pt-6">
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter className="bg-black">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
            LM
          </div>
          <div className="ml-3">
            <p className="text-sm font-semibold text-sidebar-accent">
              Lucia Martinez
            </p>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
