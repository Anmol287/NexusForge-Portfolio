import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter hover:text-blue-400 transition-colors">
          NEXUS<span className="text-blue-500">FORGE</span>
        </Link>
        
        <div className="flex gap-8 text-sm font-medium text-gray-400">
          <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="#skills" className="hover:text-white transition-colors">Skills</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
}