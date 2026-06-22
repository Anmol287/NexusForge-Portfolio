"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import FadeIn from "./FadeIn";

interface SkillItem {
  id: string;
  name: string;
  iconNode: React.ReactNode;
}

export default function SkillsCloud({ skills }: { skills: SkillItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  if (skills.length === 0) return null;

  return (
    <section id="skills" className="py-24 relative" ref={containerRef}>
      <div className="absolute inset-0 pointer-events-none bg-grid-slate-100 dark:bg-grid-slate-900/[0.04] bg-[bottom_1px_center]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-16 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
              Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Arsenal</span>
            </h2>
            <div className="hidden md:block flex-1 h-px bg-slate-200 dark:bg-white/10 ml-4" />
          </div>
        </FadeIn>

        <div className="flex flex-wrap justify-center gap-3 md:gap-6 relative min-h-[400px] items-center py-10">
          {skills.map((skill, idx) => (
            <SkillBubble key={skill.id} skill={skill} idx={idx} containerRef={containerRef} dragEnabled={!isMobile} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBubble({ skill, idx, containerRef, dragEnabled }: { skill: SkillItem; idx: number; containerRef: any; dragEnabled: boolean }) {
  const controls = useAnimation();
  
  const resumeFloating = () => {
    controls.start({
      x: 0,
      y: [0, -15, 0],
      scale: 1,
      transition: {
        y: {
          duration: 3 + Math.random() * 2,
          repeat: Infinity,
          ease: "easeInOut",
        },
        x: { type: "spring", stiffness: 300, damping: 20 },
        scale: { type: "spring", stiffness: 300, damping: 20 }
      }
    });
  };

  useEffect(() => {
    // Initial entrance then float
    controls.start({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, delay: (idx % 10) * 0.1 }
    }).then(() => {
      resumeFloating();
    });
  }, [controls, idx]);

  const handleMouseEnter = () => {
    if (!dragEnabled) return; // Don't scatter on mobile touch
    const randomX = (Math.random() - 0.5) * 80;
    const randomY = (Math.random() - 0.5) * 80;
    
    controls.start({
      x: randomX,
      y: randomY,
      scale: 1.15,
      transition: { type: "spring", stiffness: 200, damping: 10 }
    });
  };

  const handleMouseLeave = () => {
    if (!dragEnabled) return;
    resumeFloating();
  };

  const handleTap = () => {
    if (!dragEnabled) {
      // Mobile tap interaction: a fun bounce effect instead of scatter
      controls.start({
        scale: [1, 1.25, 1],
        rotate: [0, -10, 10, -5, 5, 0],
        transition: { duration: 0.5, ease: "easeInOut" }
      });
    }
  };

  return (
    <motion.div
      drag={dragEnabled}
      dragConstraints={containerRef}
      dragElastic={0.2}
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={controls}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTap={handleTap}
      whileDrag={dragEnabled ? { scale: 1.2, zIndex: 50, cursor: "grabbing" } : undefined}
      className={`group px-4 py-3 md:px-6 md:py-4 rounded-full bg-white dark:bg-slate-900/80 backdrop-blur-xl text-slate-800 dark:text-slate-200 font-bold text-sm md:text-lg flex items-center gap-2 md:gap-3 border border-slate-200 dark:border-white/10 shadow-lg shadow-slate-200/50 dark:shadow-none select-none z-10 hover:z-50 transition-colors ${
        dragEnabled ? "cursor-grab active:cursor-grabbing hover:border-pink-500/50 dark:hover:border-pink-500/50" : ""
      }`}
    >
      {skill.iconNode && (
        <div className="text-blue-600 dark:text-blue-400 group-hover:text-pink-500 transition-colors drop-shadow-sm pointer-events-none">
          {skill.iconNode}
        </div>
      )}
      <span className="pointer-events-none">{skill.name}</span>
    </motion.div>
  );
}
