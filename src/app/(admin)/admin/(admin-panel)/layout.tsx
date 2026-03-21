"use client";
import { useState } from "react";
import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const toggle = () => setSidebarOpen((prev) => !prev);
  const close = () => setSidebarOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white">
      <Navbar onToggle={toggle} sidebarOpen={sidebarOpen} />
      <div className="flex flex-1">
        <Sidebar open={sidebarOpen} onClose={close} />
        <main className="flex-1 p-8 overflow-y-auto no-scrollbar h-[calc(100vh-64px)] bg-[#0a0a0a]/30">
          <div className="mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
