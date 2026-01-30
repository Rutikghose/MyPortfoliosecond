import { personalInfo } from '../data/resumeData';
import profileImg from '../assets/images/profile.jpeg'; // This line remains unchanged

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="hero-section section-shell"
    >
      <div className="section-container hero-inner">
        <div className="hero-main">
          <div className="hero-profile-img-wrapper">
            <img
              src={profileImg}
              alt="Profile of Rutik Ghose"
              className="hero-profile-img"
            />
          </div>
          <p className="section-eyebrow">Full-Stack Developer Portfolio</p>
          <h1
            id="hero-title"
            className="hero-title"
          >
            {personalInfo.name}
          </h1>
          <p className="hero-role">
            {personalInfo.role}
          </p>
          <p className="hero-summary">
            {personalInfo.summary}
          </p>

          {/* Primary calls to action: resume download and GitHub profile */}
          <div className="hero-cta">
            <a
              href="/Rutik_Ghose_resume.pdf"
              download
              className="button-primary fade-in animate-on-scroll"
              style={{ animationDelay: '0.1s' }}
            >
              <span>Download Resume</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v14" />
                <path d="M6 11l6 6 6-6" />
                <path d="M5 21h14" />
              </svg>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="button-secondary fade-in animate-on-scroll"
              style={{ animationDelay: '0.18s' }}
            >
              <span>View GitHub</span>
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>

          <dl className="hero-meta">
            <div className="hero-meta-row">
              <dt className="hero-meta-label">Email:</dt>
              <dd>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="hero-meta-link"
                >
                  {personalInfo.email}
                </a>
              </dd>
            </div>
            <div className="hero-meta-row">
              <dt className="hero-meta-label">Phone:</dt>
              <dd>{personalInfo.phone}</dd>
            </div>
            <div className="hero-meta-row">
              <dt className="hero-meta-label">GitHub:</dt>
              <dd>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-meta-link"
                >
                  {personalInfo.github}
                </a>
              </dd>
            </div>
            <div className="hero-meta-row">
              <dt className="hero-meta-label">LinkedIn:</dt>
              <dd>
                <a
                  href={`https://${personalInfo.linkedIn.replace(
                    /^https?:\/\//,
                    '',
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-meta-link"
                >
                  {personalInfo.linkedIn}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="hero-side">
          <div className="hero-side-card">
            <p className="hero-side-label">
              Full-Stack Focus
            </p>
            <p className="hero-side-text-main">
              I work across the full stack using React.js, Node.js, Express.js,
              and MongoDB to build responsive, scalable applications with clean
              APIs, secure authentication, and reliable databases.
            </p>
            <p className="hero-side-text-sub">
              Areas of strength: REST APIs, CRUD operations, JWT
              authentication, database design, and frontend-backend integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

