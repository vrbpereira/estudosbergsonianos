import { Instagram, Mail, MapPin, Users } from "lucide-react";

import { ContactBox } from "@/components/site/ContactBox";
import { useSite } from "@/components/site/useSite";

export function Footer() {
  const { coordinators, group, ui, social } = useSite();
  return (
    <footer className="footer-glow text-footer-foreground">
      <div className="mx-auto max-w-6xl px-6">
        <ContactBox />
        <div className="grid gap-12 py-16 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-xl font-bold">{ui.text45}</h2>
            <ul className="mt-6 space-y-4">
              {coordinators.map((person) => (
                <li key={person.email}>
                  <a
                    href={`mailto:${person.email}`}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-md border border-footer-foreground/30 bg-footer-foreground/10 px-4 py-4 backdrop-blur-sm transition-colors hover:bg-footer-foreground/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-foreground"
                  >
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-footer-foreground/30 bg-footer-foreground/15">
                      <Mail className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-subtitle font-semibold">{person.name}</span>
                      <span className="block truncate text-sm text-footer-foreground/90">{person.email}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col">
            <h2 className="text-xl font-bold">{ui.text46}</h2>
            <p className="mt-6 flex items-start gap-2.5 font-display text-sm font-medium">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span>{group.location}</span>
            </p>
            <p className="mt-5 flex items-center gap-2.5">
              <Instagram aria-hidden="true" className="size-4 shrink-0" />
              <span>{social.instagram}</span>
            </p>
            <div className="mt-10 border-t border-footer-foreground/30 pt-8">
              <p className="flex items-center gap-2.5 text-sm font-semibold">
                <Users className="size-4" />
                {group.name}
              </p>
              <p className="mt-4 text-sm text-footer-foreground/85">
                {ui.text14} {group.since} — {group.acronym}. {ui.text15}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
