import { prisma } from "@/lib/prisma";
import HeroSection from "@/components/portfolio/HeroSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import JourneySection from "@/components/portfolio/JourneySection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Fetch all tables concurrently on the server
  const [profile, projects, skills, experiences, educations] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.project.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.skill.findMany({ orderBy: { level: "asc" } }),
    prisma.experience.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.education.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  // Default fallback values if database is empty/not seeded yet
  const defaultProfile = {
    id: "singleton",
    name: "Anmol Kansal",
    email: "anmolkansal287@gmail.com",
    bio: "Full-stack developer specializing in Next.js, React, and SQL. Currently building NexusForge—a high-performance portfolio engine.",
    avatarUrl: null,
    resumeUrl: null,
    githubUrl: "https://github.com/kansalanmol-js",
    linkedinUrl: "https://linkedin.com/in/anmolkansal-js",
    twitterUrl: "https://x.com/kansalanmoljs",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const activeProfile = profile || defaultProfile;

  return (
    <div className="mesh-bg w-full transition-colors duration-300">
      <HeroSection profile={activeProfile} />
      <ProjectsSection projects={projects} />
      <SkillsSection skills={skills} />
      <JourneySection experiences={experiences} educations={educations} />
      <ContactSection email={activeProfile.email} />
      <Footer profile={activeProfile} />
    </div>
  );
}
