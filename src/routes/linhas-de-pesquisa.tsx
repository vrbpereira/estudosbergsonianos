import { createFileRoute } from "@tanstack/react-router";

import { LineIcon } from "@/components/site/LineIcon";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { useSite } from "@/components/site/useSite";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
        <Accordion type="multiple" className="mt-8 space-y-4">
          {researchLines.map((line) => (
            <AccordionItem key={line.title} value={line.icon} className="rounded-md border border-border bg-card px-6">
              <AccordionTrigger className="gap-4 py-6 hover:no-underline">
              <span className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <LineIcon icon={line.icon} />
                <span className="min-w-0">
                  <span className="block font-display text-xl font-semibold">{line.title}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted-foreground">{line.summary}</span>
                </span>
              </span>
              </AccordionTrigger>
              <AccordionContent className="pb-6">
              <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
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
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
