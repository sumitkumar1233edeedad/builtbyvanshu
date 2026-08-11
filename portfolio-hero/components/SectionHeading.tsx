interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
}

export default function SectionHeading({ id, eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <p className="font-mono text-xs tracking-wider text-[var(--color-steel)] uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className="font-display text-3xl font-bold text-[var(--color-ink)]">
        {title}
      </h2>
    </div>
  );
}