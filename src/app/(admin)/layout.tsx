"use client";

import { useState } from "react";
import Header from "@/components/organisms/layout/Header";
import Sidebar from "@/components/organisms/layout/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex flex-1 flex-col lg:pl-72 max-w-screen">
        <Header setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 flex-col flex p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}