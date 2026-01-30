import { SectionShell } from '../components/SectionShell';
import { SkillGroup } from '../components/SkillGroup';
import { skills } from '../data/resumeData';

export function Skills() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="Technical Skills"
      description="Core full-stack skills grouped by frontend, backend, databases, programming languages, APIs, and tools."
    >
      <div className="skills-grid">
        <SkillGroup label="Programming Languages" items={skills.programming} />
        <SkillGroup label="Frontend" items={skills.frontend} />
        <SkillGroup label="Backend" items={skills.backend} />
        <SkillGroup label="Databases" items={skills.databases} />
        <SkillGroup label="APIs & Authentication" items={skills.apisAndAuth} />
        <SkillGroup label="Tools" items={skills.tools} />
      </div>
    </SectionShell>
  );
}

