export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className=" bg-[#050505] text-white">
      <div className="mx-auto">{children}</div>
    </div>
  );
}
