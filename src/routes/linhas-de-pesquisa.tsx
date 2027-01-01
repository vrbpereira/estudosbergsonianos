import { createFileRoute } from "@tanstack/react-router";

import { LineIcon } from "@/components/site/LineIcon";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { useSite } from "@/components/site/useSite";

const description =
  "As linhas de pesquisa do GIEB: intersecções do pensamento de Bergson com ciência, neurociência, educação e estética, e a filosofia contemporânea.";

export const Route = createFileRoute("/linhas-de-pesquisa")({
  head: () => ({
    meta: [
      { title: "Linhas de Pesquisa — GIEB" },
      { name: "description", content: description },
      { property: "og:title", content: "Linhas de Pesquisa — GIEB" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LinhasDePesquisa,
});

function LinhasDePesquisa() {
  const { researchLines, ui } = useSite();
  return (
    <>
      <PageHero
        eyebrow={ui.text35}
        title={ui.text36}
        lead={ui.text37}
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow={ui.text38} title={ui.text39} aside={`${researchLines.length} ${ui.text11}`} />
        <div className="mt-8 divide-y divide-border">
          {researchLines.map((line) => (
            <section key={line.title} aria-label={line.title} className="py-8">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <LineIcon icon={line.icon} />
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold">{line.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-muted-foreground">{line.summary}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <p className="text-base leading-relaxed text-muted-foreground">{line.description}</p>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-mono text-xs font-bold tracking-widest text-primary uppercase">{ui.text33}</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {line.topics.map((topic) => <li key={topic} className="rounded-sm bg-secondary px-3 py-1 text-sm text-secondary-foreground">{topic}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold tracking-widest text-primary uppercase">{ui.text34}</h4>
                    <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-muted-foreground">
                      {line.works.map((work) => <li key={work}>{work}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
