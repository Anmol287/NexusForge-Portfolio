import { Project } from "@/generated/prisma";
import FadeIn from "./FadeIn";
import { Github, ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16 flex-row-reverse">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white text-right">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400">Projects</span>
            </h2>
            <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <FadeIn key={project.id} delay={0.1 * idx} direction={idx % 2 === 0 ? "right" : "left"}>
              <div className="group relative rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-pink-500/50 dark:hover:border-pink-500/50 transition-colors shadow-lg hover:shadow-2xl hover:shadow-pink-500/10 dark:hover:shadow-pink-500/5 flex flex-col h-full">
                
                {/* Thumbnail */}
                <div className="relative h-64 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  {project.thumbnail ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img 
                      src={project.thumbnail} 
                      alt={project.projectName} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-300 dark:text-slate-700">
                      <FolderGit2 className="w-24 h-24 opacity-50" />
                    </div>
                  )}
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-100 dark:bg-pink-500/10 dark:text-pink-400 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
                          <Github className="w-5 h-5" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-500 dark:text-slate-400 dark:hover:text-blue-400 transition-colors">
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors">
                    {project.projectName}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-400 flex-1 leading-relaxed mb-6">
                    {project.shortDesc || project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-xs font-medium text-slate-600 dark:text-slate-300 px-3 py-1.5 bg-slate-100 dark:bg-white/5 rounded-lg border border-slate-200/50 dark:border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
