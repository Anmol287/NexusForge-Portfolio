"use client";

import { useState } from "react";
import { Briefcase, GraduationCap, Calendar, MapPin, Plus, Trash2, Edit3 } from "lucide-react";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
}

interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  period: string;
  grade?: string;
}

const SAMPLE_EXPERIENCES: ExperienceItem[] = [
  {
    id: "1",
    role: "Senior Software Engineer",
    company: "NexusForge Solutions",
    location: "San Francisco, CA (Remote)",
    period: "Oct 2024 - Present",
    description: "Leading the development of frontend architectures, crafting performant dashboards, and mentoring junior engineers.",
  },
  {
    id: "2",
    role: "Full Stack Developer",
    company: "Creative Labs",
    location: "New York, NY",
    period: "Jun 2022 - Sep 2024",
    description: "Built scalable web apps using Next.js, Node.js, and PostgreSQL. Reduced initial bundle sizes by 35%.",
  },
];

const SAMPLE_EDUCATION: EducationItem[] = [
  {
    id: "1",
    degree: "B.Tech in Computer Science & Engineering",
    school: "Apex Institute of Technology",
    location: "New Delhi, India",
    period: "2018 - 2022",
    grade: "9.2 CGPA",
  },
  {
    id: "2",
    degree: "High Secondary Education (Science)",
    school: "St. Xavier Secondary School",
    location: "New Delhi, India",
    period: "2016 - 2018",
    grade: "94.5%",
  },
];

export default function CareerHub() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <div className=" mx-auto px-4">
      {/* Header and Add Action */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="title !mb-1 text-3xl font-bold tracking-tight">Career Hub</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage your professional journey, timeline experiences, and credentials.
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-xl transition-all shadow-md hover:shadow-blue-500/20 active:scale-98 text-sm self-start sm:self-auto">
          <Plus size={18} />
          <span>Add {activeTab === 0 ? "Experience" : "Education"}</span>
        </button>
      </div>

      {/* Tabs - Modern Sliding Design */}
      <div className="relative flex p-1 bg-slate-100 dark:bg-slate-900/60 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 max-w-md w-full mb-8">
        {/* Sliding Indicator */}
        <div
          className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white dark:bg-slate-800 rounded-xl shadow-sm transition-transform duration-300 ease-in-out"
          style={{
            transform: `translateX(${activeTab * 100}%)`,
          }}
        />
        {/* Tab Buttons */}
        <button
          onClick={() => setActiveTab(0)}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 ${
            activeTab === 0
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <Briefcase size={16} />
          <span>Experience</span>
        </button>
        <button
          onClick={() => setActiveTab(1)}
          className={`relative z-10 w-1/2 py-3 flex items-center justify-center gap-2 text-sm font-semibold rounded-xl transition-colors duration-300 ${
            activeTab === 1
              ? "text-slate-900 dark:text-white"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
          }`}
        >
          <GraduationCap size={16} />
          <span>Education</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="relative">
        {activeTab === 0 && (
          <div className="animate-fade-in-up space-y-6">
            {SAMPLE_EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="group relative flex flex-col md:flex-row justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {exp.role}
                    </h3>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100/50 dark:border-blue-800/30">
                      {exp.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-slate-400" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                    {exp.description}
                  </p>
                </div>

                {/* Edit / Delete Actions */}
                <div className="flex items-center gap-3 self-end md:self-center">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all cursor-pointer">
                    <Edit3 size={16} />
                  </button>
                  <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 dark:hover:text-red-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 1 && (
          <div className="animate-fade-in-up space-y-6">
            {SAMPLE_EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="group relative flex flex-col md:flex-row justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl hover:border-blue-500/50 dark:hover:border-blue-400/50 transition-all duration-300 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {edu.degree}
                    </h3>
                    {edu.grade && (
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-800/30">
                        {edu.grade}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="text-slate-700 dark:text-slate-300 font-semibold">
                      {edu.school}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-slate-400" />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-slate-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                {/* Edit / Delete Actions */}
                <div className="flex items-center gap-3 self-end md:self-center">
                  <button className="p-2 rounded-lg text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all cursor-pointer">
                    <Edit3 size={16} />
                  </button>
                  <button className="p-2 rounded-lg text-slate-400 hover:text-red-500 dark:hover:text-red-400 bg-slate-50 dark:bg-slate-800/40 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all cursor-pointer">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
