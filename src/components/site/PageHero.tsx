export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 text-4xl font-extrabold text-balance md:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-muted-foreground">{lead}</p>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  aside,
}: {
  eyebrow?: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div>
        {eyebrow ? <p className="eyebrow text-xs!">{eyebrow}</p> : null}
        <h2 className="mt-2 text-3xl font-bold">{title}</h2>
      </div>
      {aside ? <p className="pb-1 text-sm text-muted-foreground">{aside}</p> : null}
    </div>
  );
}
