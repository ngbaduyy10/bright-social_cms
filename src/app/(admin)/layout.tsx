"use client";

import { useState } from "react";
import Header from "@/components/organisms/layout/Header";
import Sidebar from "@/components/organisms/layout/Sidebar";
import { SessionProvider } from "next-auth/react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <SessionProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="flex flex-1 flex-col lg:pl-72 min-w-0">
          <Header setSidebarOpen={setSidebarOpen} />
          <main className="flex-1 p-4 md:p-6 min-w-0 overflow-auto">{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}