// Generic section wrapper to keep spacing, typography, and headings consistent.

export function SectionShell({ id, eyebrow, title, description, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-shell">
      <div className="section-container">
        {eyebrow && (
          <p id={`${id}-eyebrow`} className="section-eyebrow">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 id={`${id}-title`} className="section-title fade-in animate-on-scroll">
            {title}
          </h2>
        )}
        {description && (
          <p className="section-description">{description}</p>
        )}
        {children && <div className="section-body">{children}</div>}
      </div>
    </section>
  );
}

