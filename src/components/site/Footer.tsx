import { Instagram, MapPin, Users } from "lucide-react";

import { ContactBox } from "@/components/site/ContactBox";
import { useSite } from "@/components/site/useSite";

export function Footer() {
  const { group, ui, social } = useSite();
  return (
    <footer className="footer-glow text-footer-foreground">
      <div className="mx-auto max-w-6xl px-6">
        <ContactBox />
        <div className="py-12">
          <h2 className="text-xl font-bold">{ui.text46}</h2>
          <p className="mt-6 flex items-start gap-2.5 font-display text-sm font-medium">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{group.location}</span>
          </p>
          <p className="mt-5 flex items-center gap-2.5">
            <Instagram aria-hidden="true" className="size-4 shrink-0" />
            <span>{social.instagram}</span>
          </p>
          <div className="mt-10 border-t border-footer-foreground/30 pt-8">
            <p className="flex items-center gap-2.5 text-sm font-semibold">
              <Users aria-hidden="true" className="size-4 shrink-0" />
              {group.name}
            </p>
            <p className="mt-4 text-sm text-footer-foreground/85">{ui.text14} {group.since} — {group.acronym}. {ui.text15}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
