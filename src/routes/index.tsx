import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { AnvilMark, HatMark } from "@/components/site/LogoMark";
import { LineIcon } from "@/components/site/LineIcon";
import { group, researchLines } from "@/data/site";

const description =
  "O GIEB reúne pesquisadoras e pesquisadores em torno da obra de Henri Bergson e de suas intersecções com ciência, neurociência, educação, estética e filosofia contemporânea.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GIEB — Grupo Interdisciplinar de Estudos Bergsonianos" },
      { name: "description", content: description },
      { property: "og:title", content: "GIEB — Grupo Interdisciplinar de Estudos Bergsonianos" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Chapéu e bigorna espalhados separadamente pelo fundo, alternando entre si.
const motifs = [
  { Mark: HatMark, position: "left-[4%] top-[8%] w-16 -rotate-12" },
  { Mark: AnvilMark, position: "left-[28%] top-[4%] w-12 rotate-6" },
  { Mark: HatMark, position: "right-[30%] top-[9%] w-12 -rotate-6" },
  { Mark: AnvilMark, position: "right-[5%] top-[12%] w-24 rotate-12" },
  { Mark: AnvilMark, position: "left-[5%] top-[48%] w-20 rotate-6" },
  { Mark: HatMark, position: "right-[4%] top-[50%] w-20 -rotate-12" },
  { Mark: HatMark, position: "left-[7%] bottom-[8%] w-16 rotate-12" },
  { Mark: AnvilMark, position: "right-[9%] bottom-[6%] w-14 -rotate-6" },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden text-foreground/8 md:block">
          {motifs.map(({ Mark, position }) => (
            <Mark key={position} className={`absolute h-auto ${position}`} />
          ))}
        </div>
        <div className="relative mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <p className="eyebrow">{group.name}</p>
          <h1 className="mt-5 text-6xl font-extrabold md:text-7xl">{group.acronym}</h1>
          <p className="mt-7 text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl md:leading-[1.65]">
            {group.intro}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/linhas-de-pesquisa"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-display text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Conheça as linhas de pesquisa
              <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/reunioes"
              className="inline-flex items-center rounded-full border border-border bg-secondary px-6 py-3 font-display text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Participe das reuniões
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow text-xs!">O que estudamos</p>
          <h2 className="mt-2 text-3xl font-bold">Linhas de pesquisa</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {researchLines.map((line) => (
              <li key={line.title}>
                <Link
                  to="/linhas-de-pesquisa"
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <LineIcon icon={line.icon} />
                  <h3 className="mt-4 text-lg font-semibold">{line.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{line.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
