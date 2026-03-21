import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {Toaster} from "sonner";

const inter = Inter({ subsets: ["latin"] });

// Ye hai professional Meta Tag setup
export const metadata: Metadata = {
  title: {
    default: "NexusForge | Anmol's Portfolio",
    template: "%s | NexusForge" // Isse inner pages par "Project | NexusForge" dikhega
  },
  description: "Next-gen Portfolio with Advanced CMS, built by Anmol.",
  icons: {
    icon: "/favicon.ico", // Public folder mein favicon zaroori hai
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full antialiased bg-black text-white`}>
        {children}
        <Toaster richColors position="top-right" closeButton />
      </body>
    </html>
  );
}