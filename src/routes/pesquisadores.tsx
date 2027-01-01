import { createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/PersonCard";
import { useSite } from "@/components/site/useSite";

const description =
  "Conheça a coordenação e os membros ativos do Grupo Interdisciplinar de Estudos Bergsonianos e as linhas de pesquisa de cada um.";

export const Route = createFileRoute("/pesquisadores")({
  head: () => ({
    meta: [
      { title: "Pesquisadores — GIEB" },
      { name: "description", content: description },
      { property: "og:title", content: "Pesquisadores — GIEB" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pesquisadores,
});

function Pesquisadores() {
  const { coordinators, members, ui } = useSite();
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="sr-only">{ui.text16}</h1>
      <section>
        <SectionHeading
          title={ui.text18}
        />
        <div className="mt-8 divide-y divide-border">
          {coordinators.map((person) => (
              <PersonCard key={person.name} person={person} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionHeading
          title={ui.text20}
        />
        <div className="mt-8 divide-y divide-border">
          {members.map((person) => (
              <PersonCard key={person.name} person={person} />
          ))}
        </div>
      </section>
    </div>
  );
}
