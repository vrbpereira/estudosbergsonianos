import { createFileRoute } from "@tanstack/react-router";

import { LineIcon } from "@/components/site/LineIcon";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { researchLines } from "@/data/site";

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
  return (
    <>
      <PageHero
        eyebrow="Investigação"
        title="Linhas de Pesquisa"
        lead="Conheça os eixos que organizam as leituras, os projetos e as discussões do GIEB."
      />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading eyebrow="Eixos de estudo" title="Linhas" aside={`${researchLines.length} linhas`} />
        <Accordion type="single" collapsible defaultValue={researchLines[0]?.title ?? ""} className="mt-8 space-y-4">
          {researchLines.map((line) => (
            <AccordionItem
              key={line.title}
              value={line.title}
              className="rounded-2xl border border-border bg-card px-6 data-[state=open]:border-primary/40"
            >
              <AccordionTrigger className="gap-4 py-5 hover:no-underline">
                <span className="grid min-w-0 flex-1 grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                  <LineIcon icon={line.icon} />
                  <span className="min-w-0">
                    <span className="block font-display text-lg font-semibold">{line.title}</span>
                    <span className="mt-0.5 block text-[0.9375rem] font-normal text-muted-foreground">
                      {line.summary}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
                <div className="grid gap-8 border-t border-border pt-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                  <p className="text-base leading-relaxed text-muted-foreground">{line.description}</p>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-mono text-xs font-bold tracking-widest text-primary uppercase">Temas</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {line.topics.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-mono text-xs font-bold tracking-widest text-primary uppercase">
                        Obras de referência
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-[0.9375rem] text-muted-foreground">
                        {line.works.map((work) => (
                          <li key={work}>{work}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
