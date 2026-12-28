import { Mail } from "lucide-react";

import { useSite } from "@/components/site/useSite";

export function ContactBox() {
  const { contact, ui } = useSite();

  return (
    <section className="border-b border-footer-foreground/30 py-12">
      <div className="max-w-2xl">
        <p className="font-subtitle text-xs font-bold tracking-[0.08em] text-footer-foreground/80 uppercase">
          {ui.text48}
        </p>
        <h2 className="mt-2 text-2xl font-bold">{ui.text49}</h2>
        <p className="mt-3 leading-relaxed text-footer-foreground/90">{ui.text50}</p>
        <a
          href={`mailto:${contact.email}`}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-footer-foreground px-6 py-3 font-subtitle text-sm font-semibold text-footer transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-foreground"
        >
          <Mail className="size-4" />
          {ui.text51}
        </a>
        <p className="mt-4 text-sm">
          <a
            href={`mailto:${contact.email}`}
            className="underline underline-offset-4 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-foreground"
          >
            {contact.email}
          </a>
        </p>
      </div>
    </section>
  );
}
