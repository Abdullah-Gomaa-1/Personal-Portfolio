function SectionHeader({ subtitle, title, highlight }) {
  return (
    <div className="mb-14">
      <p className="text-accent-soft text-subtitle font-semibold tracking-widest uppercase mb-3">
        {subtitle}
      </p>
      <h2 className="text-section-title font-extrabold tracking-tight text-text-primary">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
    </div>
  );
}

export default SectionHeader;