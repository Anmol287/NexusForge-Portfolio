import { prisma } from "@/lib/prisma";

export default async function Home() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  console.log("Projects ", projects);
  
  return (
    <div className="mesh-bg min-h-[calc(100vh-64px)] w-full transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* HERO SECTION */}
        <section className="mb-24 text-center md:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-100 dark:bg-pink-950/40 text-pink-700 dark:text-pink-400 text-xs font-semibold mb-6">
            {"Hello, I'm Anmol Kansal"}
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter mb-6 leading-none bg-gradient-to-r from-slate-900 via-indigo-900 to-pink-700 dark:from-white dark:via-slate-100 dark:to-pink-500 bg-clip-text text-transparent">
            CRAFTING <span className="italic font-light">DIGITAL</span> <br /> 
            EXPERIENCES.
          </h1>
          <p className="text-slate-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Full-stack developer specializing in Next.js, React, and SQL. 
            Currently building <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-500 font-bold">NexusForge</span>—a high-performance portfolio engine.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-pink-600 hover:bg-pink-700 active:bg-pink-800 transition-all shadow-lg shadow-pink-200 dark:shadow-none cursor-pointer">
              View Projects
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold border border-gray-300 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5 transition-all text-slate-800 dark:text-slate-200 cursor-pointer">
              Resume
            </button>
          </div>
        </section>

        {/* PROJECTS SECTION */}
      </div>
    </div>
  );
}
