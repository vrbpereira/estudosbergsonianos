import { Mail, MapPin, Users } from "lucide-react";

import { coordinators, group } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer-glow text-footer-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-xl font-bold">Entre em contato com a coordenação:</h2>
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
          <h2 className="text-xl font-bold">Redes & Informações</h2>
          <p className="mt-6 flex items-start gap-2.5 font-medium">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>{group.location}</span>
          </p>
          <div className="mt-10 border-t border-footer-foreground/30 pt-8 md:mt-auto">
            <p className="flex items-center gap-2.5 text-sm font-semibold">
              <Users className="size-4" />
              {group.name}
            </p>
            <p className="mt-4 text-sm text-footer-foreground/85">
              Desde {group.since} — {group.acronym}. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
