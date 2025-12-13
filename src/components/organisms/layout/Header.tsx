"use client";

import AvatarDropdown from "@/components/atoms/AvatarDropdown";
import CommonButton from "@/components/atoms/CommonButton";
import { AlignJustify } from "lucide-react";
import { useSession } from "next-auth/react";

interface HeaderProps {
  setSidebarOpen: (open: boolean) => void;
}

export default function Header({ setSidebarOpen }: HeaderProps) {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-20 flex-between bg-white px-4 py-3 border-b border-border shadow-sm h-[80px]">
      <CommonButton 
        className="lg:hidden  cursor-pointer p-0 h-10 w-10" 
        onClick={() => setSidebarOpen(true)}
      >
          <AlignJustify size={20} />
      </CommonButton>
      <div className="flex flex-1 justify-end">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <p className="text-lg font-medium leading-6">{session?.user?.first_name} {session?.user?.last_name}</p>
            <p className="text-sm text-muted-foreground">{session?.user?.role === "super_admin" ? "Super Admin" : "Admin"}</p>
          </div>
          <AvatarDropdown />
        </div>
      </div>
    </header>
  );
}