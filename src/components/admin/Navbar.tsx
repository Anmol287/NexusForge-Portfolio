"use client";
import Link from "next/link";

export default function Navbar({ onToggle, sidebarOpen }: { onToggle: () => void; sidebarOpen: boolean }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/50 backdrop-blur-md">
      <div className="mx-auto px-6 h-16 flex items-center gap-4">
        <button
          onClick={onToggle}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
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
          className="text-xl font-bold tracking-tighter hover:text-blue-300 transition-colors"
        >
          NEXUS<span className="text-blue-500">FORGE</span>
        </Link>
      </div>
    </nav>
  );
}
