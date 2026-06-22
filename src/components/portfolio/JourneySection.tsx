import { Experience, Education } from "@/generated/prisma";
import FadeIn from "./FadeIn";
import { Briefcase, GraduationCap, Calendar, MapPin, Building2, School } from "lucide-react";

export default function JourneySection({
  experiences,
  educations,
}: {
  experiences: Experience[];
  educations: Education[];
}) {
  if (experiences.length === 0 && educations.length === 0) return null;

  return (
    <section id="journey" className="py-32 relative overflow-hidden bg-slate-50/50 dark:bg-black/40">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[128px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-white mb-4">
              My{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                Journey
              </span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
              A timeline of my professional experience and educational background.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Experience Timeline */}
          {experiences.length > 0 && (
            <div>
              <FadeIn delay={0.1}>
                <div className="flex items-center gap-4 mb-12">
                  <div className="relative p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/20 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]">
                    <Briefcase className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">Experience</h3>
                </div>
              </FadeIn>

              <div className="space-y-12 pl-4 md:pl-6 border-l-[3px] border-emerald-500/20 dark:border-emerald-500/20">
                {experiences.map((exp, idx) => (
                  <FadeIn key={exp.id} delay={0.1 * idx} direction="right">
                    <div className="relative pl-8 md:pl-10 group">
                      {/* Premium Timeline Dot */}
                      <div className="absolute top-[44px] -left-[17.5px] md:-left-[25.5px] w-0 h-0 flex items-center justify-center z-20">
                        {/* Outer pulsing ring */}
                        <div className="absolute w-8 h-8 rounded-full bg-emerald-500/20 group-hover:bg-emerald-500/40 group-hover:scale-[1.75] transition-all duration-500" />
                        {/* Inner border */}
                        <div className="absolute w-4 h-4 rounded-full border-2 border-emerald-500 bg-white dark:bg-slate-900 group-hover:border-emerald-400 transition-colors duration-300 z-10" />
                        {/* Core glowing dot */}
                        <div className="absolute w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] group-hover:bg-emerald-400 group-hover:scale-150 transition-all duration-300 z-20" />
                      </div>
                      {/* Connecting Line Glow */}
                      <div className="absolute top-[44px] -left-[17.5px] md:-left-[25.5px] w-0 h-full flex justify-center z-10">
                        <div className="w-[3px] h-full bg-gradient-to-b from-emerald-500/50 via-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      <div className="relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 p-7 md:p-8 rounded-3xl transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-emerald-500/10 hover:border-emerald-500/30 dark:hover:border-emerald-500/30 overflow-hidden">
                        {/* Premium Hover Gradient Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                            <h4 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                              {exp.role}
                            </h4>
                            <span className="flex items-center w-fit gap-1.5 text-sm font-semibold text-slate-600 dark:text-emerald-300/80 bg-slate-100 dark:bg-emerald-500/10 border border-slate-200 dark:border-emerald-500/20 px-3.5 py-1.5 rounded-full shadow-sm">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-slate-700 dark:text-slate-300 font-medium mb-5">
                            <div className="flex items-center gap-1.5">
                              <Building2 className="w-4 h-4 text-emerald-500/70" />
                              {exp.company}
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </div>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base">
                            {exp.description}
                          </p>
                        </div>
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
                <div className="flex items-center gap-4 mb-12">
                  <div className="relative p-3.5 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/10 border border-teal-500/20 shadow-[0_0_30px_-5px_rgba(20,184,166,0.3)]">
                    <GraduationCap className="w-7 h-7 text-teal-600 dark:text-teal-400" />
                  </div>
                  <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">Education</h3>
                </div>
              </FadeIn>

              <div className="space-y-12 pl-4 md:pl-6 border-l-[3px] border-teal-500/20 dark:border-teal-500/20">
                {educations.map((edu, idx) => (
                  <FadeIn key={edu.id} delay={0.2 + 0.1 * idx} direction="left">
                    <div className="relative pl-8 md:pl-10 group">
                      {/* Premium Timeline Dot */}
                      <div className="absolute top-[44px] -left-[17.5px] md:-left-[25.5px] w-0 h-0 flex items-center justify-center z-20">
                        {/* Outer pulsing ring */}
                        <div className="absolute w-8 h-8 rounded-full bg-teal-500/20 group-hover:bg-teal-500/40 group-hover:scale-[1.75] transition-all duration-500" />
                        {/* Inner border */}
                        <div className="absolute w-4 h-4 rounded-full border-2 border-teal-500 bg-white dark:bg-slate-900 group-hover:border-teal-400 transition-colors duration-300 z-10" />
                        {/* Core glowing dot */}
                        <div className="absolute w-1.5 h-1.5 rounded-full bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.8)] group-hover:bg-teal-400 group-hover:scale-150 transition-all duration-300 z-20" />
                      </div>
                      {/* Connecting Line Glow */}
                      <div className="absolute top-[44px] -left-[17.5px] md:-left-[25.5px] w-0 h-full flex justify-center z-10">
                        <div className="w-[3px] h-full bg-gradient-to-b from-teal-500/50 via-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      <div className="relative bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200/60 dark:border-white/10 p-7 md:p-8 rounded-3xl transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 hover:shadow-teal-500/10 hover:border-teal-500/30 dark:hover:border-teal-500/30 overflow-hidden">
                        {/* Premium Hover Gradient Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                            <h4 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-teal-500 dark:group-hover:text-teal-400 transition-colors">
                              {edu.degree}
                            </h4>
                            <span className="flex items-center w-fit gap-1.5 text-sm font-semibold text-slate-600 dark:text-teal-300/80 bg-slate-100 dark:bg-teal-500/10 border border-slate-200 dark:border-teal-500/20 px-3.5 py-1.5 rounded-full shadow-sm">
                              <Calendar className="w-4 h-4" />
                              {edu.period}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-slate-700 dark:text-slate-300 font-medium mb-5">
                            <div className="flex items-center gap-1.5">
                              <School className="w-4 h-4 text-teal-500/70" />
                              {edu.school}
                            </div>
                            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                              <MapPin className="w-4 h-4" />
                              {edu.location}
                            </div>
                          </div>
                          {edu.grade && (
                            <div className="inline-flex items-center px-4 py-2 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-sm text-slate-600 dark:text-slate-400 shadow-sm backdrop-blur-sm">
                              Grade:{" "}
                              <strong className="ml-1.5 text-slate-900 dark:text-white font-bold">{edu.grade}</strong>
                            </div>
                          )}
                        </div>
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
