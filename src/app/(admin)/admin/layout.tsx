export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background text-foreground transition-colors duration-250 min-h-screen">
      <div className="mx-auto">{children}</div>
    </div>
  );
}
