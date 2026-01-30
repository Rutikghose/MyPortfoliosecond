// Small reusable block for grouped skills, styled with standard CSS classes.

export function SkillGroup({ label, items }) {
  return (
    <div className="skill-group slide-up animate-on-scroll">
      <h3 className="skill-group-title">{label}</h3>
      <div className="skill-tags">
        {items.map((item, idx) => (
          <span key={item} className="skill-tag fade-in animate-on-scroll" style={{ animationDelay: `${0.06 * idx + 0.1}s` }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

