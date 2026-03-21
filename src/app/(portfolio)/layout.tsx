import Navbar from "@/components/portfolio/Navbar";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Portfolio specific UI elements */}
      <Navbar />
      
      {/* Main content area for home, projects, etc. */}
      <main className="flex-1">
        {children}
      </main>

      {/* Aap yahan Portfolio ka specific Footer bhi add kar sakte ho baad mein */}
    </>
  );
}