import { Mail } from "lucide-react";

import { useSite } from "@/components/site/useSite";

export function ContactBox() {
  const { contact, ui } = useSite();

  return (
    <section className="border-t border-border bg-surface/40">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-md border border-primary/30 bg-card p-8 md:p-10">
          <p className="eyebrow text-xs!">{ui.text48}</p>
          <h2 className="mt-2 text-3xl font-bold">{ui.text49}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{ui.text50}</p>
          <a
            href={`mailto:${contact.email}`}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-subtitle text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <Mail className="size-4" />
            {ui.text51}
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            <a
              href={`mailto:${contact.email}`}
              className="underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {contact.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
