"use client";

import Image from "next/image";
import DefaultAvatar from "@/static/icons/default_avatar.png";
import { User, LogOut } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { useState } from "react";
import { signOut } from "next-auth/react";

export default function AvatarDropDown() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await signOut();
    setLoading(false);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild> 
        <Button className="w-11 h-11 p-0 rounded-full bg-white hover:bg-white overflow-hidden cursor-pointer">
          <Image 
            src={DefaultAvatar} 
            alt={"User Avatar"} 
            className="object-cover w-full h-full" 
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 border-gray-200">
        <div className="flex items-center justify-start gap-2 px-2 py-1">
          <div className="flex flex-col">
            <p className="font-sm truncate">Duy Nguyen</p>
            <p className="truncate text-sm text-muted-foreground">
              @ngbaduyy05
            </p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="cursor-pointer"
        >
          <User className="mr-1" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          className="cursor-pointer text-red-600 focus:text-red-600"
          onClick={handleLogout}
          disabled={loading}
        >
          <LogOut className="mr-1" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}