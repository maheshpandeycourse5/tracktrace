"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import NotificationIcon from "./Icons/NotificationIcon";
import { SidebarTrigger } from "./ui/sidebar";
import { Separator } from "@radix-ui/react-separator";

export default function Header() {
  const [language, setLanguage] = useState(false); // false = EN, true = ES

  return (
    <div className="flex items-center justify-between p-2 w-full gap-4 h-[85px]">
      {/* Left Section */}
      <div className="flex items-center justify-between bg-secondary w-[85%] p-4 h-full rounded-sm">
        <div className="flex gap-8 items-center ">
          <div className="flex items-center gap -2">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <span className="font-bold text-[30px]">TRACK & TRACE</span>
          </div>

          {/* MAZ Dropdown */}
          <Select defaultValue="MAZ">
            <SelectTrigger className="w-40 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MAZ">MAZ</SelectItem>
              <SelectItem value="XYZ">XYZ</SelectItem>
            </SelectContent>
          </Select>

          {/* Mexico Dropdown */}
          <Select defaultValue="Mexico">
            <SelectTrigger className="w-40 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Mexico">Mexico</SelectItem>
              <SelectItem value="USA">USA</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {/* Language Toggle */}
        <div>
          <span className="text-gray-500 text-sm block mb-1">
            Change language
          </span>
          <div className="flex items-center gap-2">
            <span>English (EN)</span>
            <Switch
              checked={language}
              onCheckedChange={setLanguage}
              className="data-[state=checked]:bg-yellow-400"
            />
            <span>Español (ES)</span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center bg-secondary p-4 h-full rounded-sm">
        {/* Notifications */}
        <div className="flex items-center">
          Notifications
          <div className="ml-2 w-7 h-7 rounded-full bg-black flex items-center justify-center">
            <NotificationIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
