"use client";
import { useState } from "react";
import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggle = () => setSidebarOpen((prev) => !prev);
  const close = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-250">
      <Navbar onToggle={toggle} sidebarOpen={sidebarOpen} />
      <div className="flex flex-1">
        <Sidebar open={sidebarOpen} onClose={close} />
        <main className="flex-1 p-8 overflow-y-auto no-scrollbar h-[calc(100vh-64px)] bg-slate-50/80 dark:bg-[#06090e]/30">
          <div className="mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
