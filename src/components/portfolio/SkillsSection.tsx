import { Skill } from "@/generated/prisma";
import IconRenderer from "./IconRenderer";
import SkillsCloud from "./SkillsCloud";

export default function SkillsSection({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) return null;

  const skillItems = skills.map((skill) => ({
    id: skill.id,
    name: skill.name,
    iconNode: skill.icon ? <IconRenderer name={skill.icon} className="w-6 h-6" /> : null,
  }));

  return <SkillsCloud skills={skillItems} />;
}
