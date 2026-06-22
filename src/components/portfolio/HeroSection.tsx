import { Profile } from "@/generated/prisma";
import FadeIn from "./FadeIn";
import MagneticButton from "./MagneticButton";
import { Github, Linkedin, Twitter, Download, ArrowRight, Mail } from "lucide-react";
import Image from "next/image";

export default function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten animate-pulse" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-center gap-12 md:gap-24">
        
        {/* Left Side: Text content */}
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 mb-8 backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Available for new opportunities</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-[1.1] text-slate-900 dark:text-white">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 bg-clip-text text-transparent whitespace-nowrap">
                {/* {profile.name.split(" ")[0]} */}
                {profile.name}
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed font-light">
              {profile.bio || "Crafting digital experiences with modern web technologies. I build scalable, high-performance applications."}
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <MagneticButton>
              <a href="#projects" className="group flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/20 dark:shadow-white/10">
                View My Work
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </MagneticButton>
            
            {profile.resumeUrl && (
              <MagneticButton>
                <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white rounded-full font-bold transition-all hover:bg-slate-50 dark:hover:bg-white/10 active:scale-95">
                  <Download className="w-5 h-5" />
                  Resume
                </a>
              </MagneticButton>
            )}
          </FadeIn>

          <FadeIn delay={0.5} className="mt-12 flex items-center gap-5">
            {profile.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full">
                <Github className="w-6 h-6" />
              </a>
            )}
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full">
                <Linkedin className="w-6 h-6" />
              </a>
            )}
            {profile.twitterUrl && (
              <a href={profile.twitterUrl} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-sky-500 dark:text-slate-400 dark:hover:text-sky-400 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full">
                <Twitter className="w-6 h-6" />
              </a>
            )}
            <a href="mailto:contact@nexusforge.dev" className="text-slate-500 hover:text-pink-500 dark:text-slate-400 dark:hover:text-pink-400 transition-colors p-2 hover:bg-slate-100 dark:hover:bg-white/10 rounded-full">
              <Mail className="w-6 h-6" />
            </a>
          </FadeIn>
        </div>

        {/* Right Side: Abstract visual or Avatar */}
        <div className="flex-1 w-full flex justify-center md:justify-end">
          <FadeIn delay={0.4} direction="left">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {profile.avatarUrl ? (
                <div className="absolute inset-0 rounded-[2rem] overflow-hidden border-8 border-white/50 dark:border-white/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-pink-500 rounded-[2rem] rotate-3 hover:rotate-0 transition-transform duration-500 opacity-80 backdrop-blur-3xl shadow-2xl flex items-center justify-center">
                   <span className="text-9xl font-black text-white/50">{profile.name.charAt(0)}</span>
                </div>
              )}
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400/20 dark:bg-yellow-400/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 dark:bg-blue-500/10 rounded-full blur-2xl" />
            </div>
          </FadeIn>
        </div>
        
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity hidden md:flex">
        <span className="text-xs font-medium tracking-widest uppercase text-slate-500">Scroll</span>
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-slate-500 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce mt-1" />
        </div>
      </div>
    </section>
  );
}
