import { prisma } from "@/lib/prisma";

export default async function Home() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  console.log("Projects ",projects)
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* HERO SECTION */}
      <section className="mb-24 text-center md:text-left">
        <h2 className="text-blue-500 font-mono mb-4">{"Hello, I'm Anmol Kansal"}</h2>
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 leading-none">
          CRAFTING <span className="text-gray-500 italic">DIGITAL</span> <br /> 
          EXPERIENCES.
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed">
          Full-stack developer specializing in Next.js, React, and SQL. 
          Currently building <span className="text-white">NexusForge</span>—a high-performance portfolio engine.
        </p>
        
        <div className="mt-10 flex gap-4 justify-center md:justify-start">
          <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-blue-500 hover:text-white transition-all">
            View Projects
          </button>
          <button className="px-8 py-3 border border-gray-700 rounded-full hover:border-white transition-all">
            Resume
          </button>
        </div>
      </section>

      {/* PROJECTS SECTION (Aapka purana projects.map code yahan aayega) */}
    </div>
  );
}
