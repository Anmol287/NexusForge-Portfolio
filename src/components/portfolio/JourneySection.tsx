import { Experience, Education } from "@/generated/prisma";
import FadeIn from "./FadeIn";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

export default function JourneySection({ 
  experiences, 
  educations 
}: { 
  experiences: Experience[], 
  educations: Education[] 
}) {
  if (experiences.length === 0 && educations.length === 0) return null;

  return (
    <section id="journey" className="py-24 relative bg-slate-50/50 dark:bg-black/20">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">Journey</span>
            </h2>
            <div className="flex-1 h-px bg-slate-200 dark:bg-white/10" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Experience Timeline */}
          {experiences.length > 0 && (
            <div>
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-3 mb-10">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Experience</h3>
                </div>
              </FadeIn>
              
              <div className="space-y-8 pl-4 border-l-2 border-emerald-500/20 dark:border-emerald-500/30">
                {experiences.map((exp, idx) => (
                  <FadeIn key={exp.id} delay={0.1 * idx} direction="right">
                    <div className="relative pl-8">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-4 border-emerald-500 shadow-sm" />
                      
                      <div className="bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 p-6 rounded-3xl hover:border-emerald-500/30 dark:hover:border-emerald-500/30 transition-colors shadow-sm hover:shadow-md group">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                            {exp.role}
                          </h4>
                          <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1.5 rounded-full">
                            <Calendar className="w-3.5 h-3.5" />
                            {exp.period}
                          </span>
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 font-medium mb-3">
                          {exp.company} • <span className="text-slate-500 dark:text-slate-500">{exp.location}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {/* Education Timeline */}
          {educations.length > 0 && (
            <div>
              <FadeIn delay={0.2}>
                <div className="flex items-center gap-3 mb-10">
                  <div className="p-3 bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 rounded-2xl">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Education</h3>
                </div>
              </FadeIn>
              
              <div className="space-y-8 pl-4 border-l-2 border-teal-500/20 dark:border-teal-500/30">
                {educations.map((edu, idx) => (
                  <FadeIn key={edu.id} delay={0.2 + 0.1 * idx} direction="left">
                    <div className="relative pl-8">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border-4 border-teal-500 shadow-sm" />
                      
                      <div className="bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 p-6 rounded-3xl hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-colors shadow-sm hover:shadow-md group">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-500 dark:group-hover:text-teal-400 transition-colors">
                            {edu.degree}
                          </h4>
                          <span className="flex items-center gap-1.5 text-xs font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10 px-3 py-1.5 rounded-full">
                            <Calendar className="w-3.5 h-3.5" />
                            {edu.period}
                          </span>
                        </div>
                        <div className="text-slate-700 dark:text-slate-300 font-medium mb-3">
                          {edu.school} • <span className="text-slate-500 dark:text-slate-500">{edu.location}</span>
                        </div>
                        {edu.grade && (
                          <div className="inline-flex items-center px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-600 dark:text-slate-400">
                            Grade: <strong className="ml-1 text-slate-900 dark:text-white">{edu.grade}</strong>
                          </div>
                        )}
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
