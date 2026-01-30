import { SectionShell } from '../components/SectionShell';
import { education } from '../data/resumeData';

export function Education() {
  return (
    <SectionShell
      id="education"
      eyebrow="Education"
      title="Education"
      description="Formal education in Computer Science and Information Technology with strong academic performance."
    >
      <div className="education-list">
        {education.map((item) => (
          <article
            key={item.degree}
            className="education-card"
          >
            <h3 className="education-degree">
              {item.degree}
            </h3>
            <p className="education-institution">{item.institution}</p>
            <p className="education-detail">
              {item.details}
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

