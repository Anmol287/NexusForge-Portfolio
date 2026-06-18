"use client";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar({ onToggle, sidebarOpen }: { onToggle: () => void; sidebarOpen: boolean }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border dark:border-zinc-900 bg-background/80 dark:bg-[#06090e]/80 backdrop-blur-md transition-colors duration-250">
      <div className="mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggle}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-black/5 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5 transition-all group cursor-pointer"
            aria-label="Toggle sidebar"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              {/* Top line: rotates to \ when open */}
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                sidebarOpen ? "rotate-45 translate-y-[7px]" : ""
              }`} />
              {/* Middle line: fades out when open */}
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${
                sidebarOpen ? "opacity-0 scale-x-0" : ""
              }`} />
              {/* Bottom line: rotates to / when open */}
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                sidebarOpen ? "-rotate-45 -translate-y-[9px]" : ""
              }`} />
            </div>
          </button>

          <Link
            href="/admin/dashboard"
            className="text-xl font-bold tracking-tighter text-slate-900 dark:text-white hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
          >
            NEXUS<span className="text-pink-500">FORGE</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
