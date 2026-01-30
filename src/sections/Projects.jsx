import { SectionShell } from '../components/SectionShell';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/resumeData';

export function Projects() {
  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Full-Stack Projects"
      description="Academic and self-driven projects built using React.js, Node.js, Express.js, and MongoDB with a strong focus on REST APIs and authentication."
    >
      <div className="projects-grid">
        {projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} idx={idx} />
        ))}
      </div>
    </SectionShell>
  );
}

