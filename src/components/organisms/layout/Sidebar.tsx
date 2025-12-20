"use client";

import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { sidebarMenuItems } from "@/utils/constant";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import CommonButton from "@/components/atoms/CommonButton";
import Logo from "@/components/atoms/Logo";
import SearchInput from "@/components/molecules/SearchInput";
import { AdminRole } from "@/types";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();

  const filteredMenuItems = sidebarMenuItems.filter((item) => {
    if (item.id === "admins") {
      return session?.user?.role === AdminRole.SUPER_ADMIN;
    }
    return true;
  });

  return (
    <>
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side="left"
          className="w-72 bg-white border-none"
        >
          <div className="flex flex-col h-full">
            <SheetHeader className="flex flex-row items-center gap-3 px-3 mx-1 h-[80px] border-b border-border">
              <SheetTitle>
                <Logo className="text-black" />
              </SheetTitle>
            </SheetHeader>

            <div className="flex flex-col items-start gap-1 p-3">
              <SearchInput className="w-full mb-2" classNameInput="h-11" />

              {filteredMenuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = pathname === item.path;
                
                return (
                  <CommonButton
                    key={item.id}
                    onClick={() => {
                      router.push(item.path);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-start space-x-3 px-4 py-6 text-md  ${
                      isActive
                        ? "bg-secondary text-primary"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    <IconComponent className={isActive ? "text-primary" : "text-black"} />
                    <span className="text-lg font-medium">{item.label}</span>
                  </CommonButton>
                );
              })}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <aside className="fixed left-0 top-0 h-full hidden lg:flex flex-col bg-white w-72 border-r border-border shadow-sm">
        <div className="flex items-center gap-3 px-3 mx-1 h-[80px] border-b border-border">
          <Logo className="text-black" />
        </div>

        <div className="flex flex-col items-start gap-1 p-3">
          <SearchInput className="w-full mb-2" classNameInput="h-11" />

          {filteredMenuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = pathname === item.path;
            
            return (
              <CommonButton
                key={item.id}
                onClick={() => router.push(item.path)}
                className={`w-full flex items-center justify-start space-x-3 px-4 py-6 text-md  ${
                  isActive
                    ? "bg-secondary text-primary"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
              >
                <IconComponent className={isActive ? "text-primary" : "text-black"} />
                <span className="text-lg font-medium">{item.label}</span>
              </CommonButton>
            );
          })}
        </div>
      </aside>
    </>
  );
}