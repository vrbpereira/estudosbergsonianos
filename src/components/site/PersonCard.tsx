import { useSite } from "@/components/site/useSite";
import { BookOpen, ExternalLink, Mail } from "lucide-react";

import type { Person } from "@/data/site";

function initials(name: string) {
  const parts = name
    .replace(/^(Profa?\.|Dra?\.)\s*/gi, "")
    .replace(/^(Profa?\.|Dra?\.)\s*/gi, "")
    .trim()
    .split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function PersonCard({ person }: { person: Person }) {
  const { ui } = useSite();
  return (
    <article className="flex flex-col rounded-md border border-border bg-card p-6">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <span
          aria-hidden="true"
          className="inline-flex size-18 shrink-0 items-center justify-center rounded-md bg-accent font-subtitle text-xl font-bold text-accent-foreground"
        >
          {initials(person.name)}
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold">{person.name}</h3>
          {person.role ? <p className="font-subtitle text-sm font-medium text-primary">{person.role}</p> : null}
        </div>
      </div>
      <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted-foreground">{person.bio}</p>
      {person.line || person.email || person.lattes ? (
        <ul className="mt-auto space-y-2.5 border-t border-border pt-5 text-[0.9375rem] text-muted-foreground [article>&]:mt-6">
          {person.line ? (
            <li className="flex items-start gap-2.5">
              <BookOpen className="mt-1 size-4 shrink-0 text-primary" />
              <span>{person.line}</span>
            </li>
          ) : null}
          {person.email ? (
            <li className="flex items-start gap-2.5">
              <Mail className="mt-1 size-4 shrink-0 text-primary" />
              <a href={`mailto:${person.email}`} className="min-w-0 break-words hover:text-foreground hover:underline">
                {person.email}
              </a>
            </li>
          ) : null}
          {person.lattes ? (
            <li className="flex items-start gap-2.5">
              <ExternalLink className="mt-1 size-4 shrink-0 text-primary" />
              <a href={person.lattes} target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">{ui.text47}</a>
            </li>
          ) : null}
        </ul>
      ) : null}
    </article>
  );
}
