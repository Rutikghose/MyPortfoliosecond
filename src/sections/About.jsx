import { SectionShell } from '../components/SectionShell';
import { experience, achievements } from '../data/resumeData';

export function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="Profile & Experience"
      description="Full-stack developer with academic and project-based experience using the MERN stack to deliver real-world web applications."
    >
      <div className="about-grid">
        <div className="about-text">
          <p>
            I am a Full-Stack Developer (Fresher) with hands-on experience
            building scalable web applications using React.js, Node.js,
            Express.js, and MongoDB. My work focuses on REST APIs,
            authentication, database design, and smooth integration between the
            frontend and backend.
          </p>
          <p>
            Through academic projects, I have implemented CRUD operations,
            JWT-based authentication, and clean API contracts while working with
            MongoDB, MongoDB Atlas, and SQL. I prioritize clean, readable code,
            performance optimization, and reliable data handling.
          </p>
          <p>
            I actively use Git and GitHub for version control and collaboration,
            and I enjoy applying practical coding skills to solve real-world
            problems.
          </p>

          <div className="about-card">
            <h3 className="about-card-title">
              {experience.title}
            </h3>
            <ul className="about-card-list">
              {experience.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside>
          <div className="about-card">
            <h3 className="about-card-title">
              Achievements & Certifications
            </h3>
            <ul className="about-card-list">
              {achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}

