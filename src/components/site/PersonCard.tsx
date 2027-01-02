import { useSite } from "@/components/site/useSite";
import { BookOpen, Mail } from "lucide-react";

import lattesMark from "@/assets/lattes-mask.png.asset.json";

import type { Person } from "@/data/site";

function LattesIcon({ className }: { className?: string }) {
  const mask = `url(${lattesMark.url})`;
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        backgroundColor: "currentColor",
        maskImage: mask,
        WebkitMaskImage: mask,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
    />
  );
}

export function PersonCard({ person }: { person: Person }) {
  const { ui } = useSite();
  return (
    <article className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 py-8 sm:gap-6">
      <span aria-hidden="true" className="block h-20 w-16 shrink-0 bg-accent sm:h-28 sm:w-24" />
      <div className="min-w-0">
        <div className="flex items-start gap-3">
          <h3 className="min-w-0 text-lg font-semibold">{person.name}</h3>
          <div className="flex shrink-0 items-center gap-1">
          {person.email ? (
            <a href={`mailto:${person.email}`} aria-label={`${ui.emailPerson} ${person.name}`} className="inline-flex size-8 shrink-0 items-center justify-center text-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <Mail aria-hidden="true" className="size-5" />
            </a>
          ) : (
            <span role="img" aria-label={`${ui.emailPending} ${person.name}`} title={`${ui.emailPending} ${person.name}`} className="inline-flex size-8 shrink-0 items-center justify-center text-muted-foreground">
              <Mail aria-hidden="true" className="size-5" />
            </span>
          )}
          {person.lattes ? (
            <a href={person.lattes} target="_blank" rel="noopener noreferrer" aria-label={`${ui.text47} — ${person.name}`} title={ui.text47} className="inline-flex size-8 shrink-0 items-center justify-center text-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <LattesIcon className="size-5" />
            </a>
          ) : (
            <span role="img" aria-label={`${ui.lattesPending} ${person.name}`} title={`${ui.lattesPending} ${person.name}`} className="inline-flex size-8 shrink-0 items-center justify-center text-muted-foreground">
              <LattesIcon className="size-5" />
            </span>
          )}
          </div>
        </div>
        {person.role ? <p className="font-subtitle text-sm font-medium text-primary">{person.role}</p> : null}
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">{person.bio}</p>
        {person.line ? (
          <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-muted-foreground">
            {person.line ? <li className="flex items-start gap-2.5"><BookOpen aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" /><span>{person.line}</span></li> : null}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
