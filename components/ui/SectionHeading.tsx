interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="font-mono text-xs uppercase tracking-[0.35em] text-amber-300/80">{eyebrow}</p>
      <h2 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">{title}</h2>
      <p className="text-base leading-8 text-stone-300 sm:text-lg">{description}</p>
    </div>
  );
}
