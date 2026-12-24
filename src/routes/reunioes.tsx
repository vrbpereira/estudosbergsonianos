import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, Clock, Mail, MapPin, Repeat } from "lucide-react";

import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { useSite } from "@/components/site/useSite";

const description =
  "Agenda dos encontros de leitura do GIEB, percurso de leituras do grupo e como participar das reuniões.";

export const Route = createFileRoute("/reunioes")({
  head: () => ({
    meta: [
      { title: "Reuniões — GIEB" },
      { name: "description", content: description },
      { property: "og:title", content: "Reuniões — GIEB" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Reunioes,
});

function Reunioes() {
  const { coordinators, meeting, readings, ui } = useSite();
  const contact = coordinators[0];

  return (
    <>
      <PageHero
        eyebrow={ui.text26}
        title={ui.text27}
        lead={ui.text28}
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <section>
          <SectionHeading eyebrow={ui.text29} title={ui.text30} />
          <div className="mt-8 grid gap-6 rounded-md border border-primary/30 bg-card p-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-8 md:p-8">
            <span className="inline-flex size-16 items-center justify-center rounded-md border border-primary/40 bg-primary/15 text-primary">
              <CalendarClock className="size-7" />
            </span>
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold">{meeting.title}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{meeting.description}</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Repeat className="size-4 text-primary" />
                  {meeting.frequency}
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-primary" />
                  {meeting.format}
                </li>
              </ul>
            </div>
            <div className="border-t border-border pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8 md:text-right">
              <p className="font-mono text-xs tracking-widest text-primary uppercase">{ui.text21}</p>
              <p className="mt-1 font-subtitle text-lg font-bold">{meeting.day}</p>
              <p className="mt-1 flex items-center gap-2 font-mono text-lg font-bold text-primary md:justify-end">
                <Clock className="size-4" />
                {meeting.time}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <SectionHeading eyebrow={ui.text31} title={ui.text32} aside={`${readings.length} ${ui.text10}`} />
          <ol className="mt-8 space-y-4">
            {readings.map((reading, index) => (
              <li
                key={reading.title}
                className="grid gap-4 rounded-md border border-border bg-card p-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
              >
                <span className="font-mono text-sm font-bold text-primary">
                  {String(index + 1).padStart(2, "0")} · {reading.year}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{reading.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-muted-foreground">{reading.note}</p>
                </div>
                <span
                  className={`w-fit rounded-sm px-3 py-1 font-subtitle text-xs font-semibold ${
                    reading.statusId === "current"
                      ? "bg-primary text-primary-foreground"
                      : reading.statusId === "completed"
                        ? "bg-success text-success-foreground"
                        : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {reading.status}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {contact ? (
          <section className="mt-20 rounded-md border border-border bg-surface p-8">
            <p className="eyebrow text-xs!">{ui.text22}</p>
            <h2 className="mt-2 text-2xl font-bold">{ui.text23}</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{ui.text24}</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-subtitle text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Mail className="size-4" />{ui.text25}</a>
          </section>
        ) : null}
      </div>
    </>
  );
}
