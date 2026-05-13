import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider"; // Jo humne abhi banaya
import QueryProvider from "@/lib/query-provider"; // TanStack Query wala wrapper

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "NexusForge | Anmol's Portfolio",
    template: "%s | NexusForge",
  },
  description: "Next-gen Portfolio with Advanced CMS, built by Anmol.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} h-full antialiased bg-background text-foreground`}>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster richColors position="top-right" closeButton />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}