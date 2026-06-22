"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Cpu, FolderKanban, LayoutDashboard, MessageSquare,
  Settings, UserPlus, Hammer, ChevronDown, LogOut,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { signOut } from "next-auth/react";


const menuItems = [
  { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin/dashboard" },
  { name: "Career Hub", icon: <FileText size={20} />, path: "/admin/career-hub" },
  { name: "Projects", icon: <FolderKanban size={20} />, path: "/admin/projects" },
  { name: "Skills", icon: <Cpu size={20} />, path: "/admin/skills" },
  { name: "Inquiries", icon: <MessageSquare size={20} />, path: "/admin/inquiries" },
  {
    name: "Settings",
    icon: <Settings size={20} />,
    path: "/admin/settings",
    subItems: [
      { name: "Manage Admins", icon: <UserPlus size={16} />, path: "/admin/settings/manage" },
      { name: "Maintenance", icon: <Hammer size={16} />, path: "/admin/settings/maintenance" },
    ],
  },
];

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const close = onClose;

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    menuItems.forEach((item) => {
      if (item.subItems && pathname.startsWith(item.path)) {
        initial[item.path] = true;
      }
    });
    return initial;
  });

  const toggleExpand = (path: string) =>
    setExpanded((prev) => ({ ...prev, [path]: !prev[path] }));

  const handleLogout = async () => {
    toast.info("Logging out...", { description: "Securing your session." });
    await signOut({ callbackUrl: "/admin", redirect: true });
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={close}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed md:sticky top-0 z-40 h-screen w-64
          flex flex-col bg-[--card-bg] border-r border-border
          transition-all duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:top-16 md:h-[calc(100vh-64px)]
          ${!open ? "md:-translate-x-full md:w-0 md:overflow-hidden md:border-0" : ""}
        `}
      >
        {/* Logo — only visible on mobile (desktop has it in Navbar) */}
        <div className="px-6 py-5 border-b border-border md:hidden">
          <h2 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
            Nexus<span className="text-blue-500">Forge</span>
          </h2>
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-1 flex-1 overflow-y-auto no-scrollbar px-4 py-4">
          {menuItems.map((item) => {
            const hasSubItems = !!item.subItems;
            const isExpanded = expanded[item.path] ?? false;
            const isParentActive =
              item.path === "/admin/dashboard"
                ? pathname === item.path
                : pathname.startsWith(item.path);

            const itemClass = `flex items-center justify-between p-3 rounded-xl border border-transparent transition-all duration-200 group cursor-pointer ${
              isParentActive
                ? "bg-blue-600/10 text-blue-600 dark:text-blue-500 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white"
            }`;

            const inner = (
              <>
                <div className="flex items-center gap-3">
                  <span className={isParentActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white"}>
                    {item.icon}
                  </span>
                  <span className="font-medium text-sm">{item.name}</span>
                </div>
                {hasSubItems && (
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${isExpanded ? "rotate-180 text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-gray-600"}`}
                  />
                )}
              </>
            );

            return (
              <div key={item.path} className="flex flex-col gap-1">
                {hasSubItems ? (
                  <div className={itemClass} onClick={() => toggleExpand(item.path)}>
                    {inner}
                  </div>
                ) : (
                  <Link href={item.path} className={itemClass} onClick={close}>
                    {inner}
                  </Link>
                )}

                {hasSubItems && isExpanded && (
                  <div className="ml-9 mt-1 flex flex-col gap-1 border-l border-slate-200 dark:border-zinc-800 pl-4 animate-in fade-in slide-in-from-top-1 duration-300">
                    {item.subItems!.map((sub) => {
                      const isSubActive = pathname === sub.path;
                      return (
                        <Link
                          key={sub.path}
                          href={sub.path}
                          onClick={close}
                          className={`flex items-center gap-2 py-2 px-3 rounded-lg text-[13px] transition-all ${
                            isSubActive
                              ? "text-blue-600 dark:text-blue-400 font-bold bg-blue-500/5"
                              : "text-slate-500 hover:text-slate-900 dark:text-gray-500 dark:hover:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5"
                          }`}
                        >
                          {sub.icon}
                          {sub.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Logout — pinned to bottom */}
        <div className="px-4 py-4 border-t border-[var(--border)]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-500/5 hover:border-red-500/20 border border-transparent transition-all duration-200 group"
          >
            <span className="text-slate-500 dark:text-gray-500 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
              <LogOut size={20} />
            </span>
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
