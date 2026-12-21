import { createFileRoute } from "@tanstack/react-router";

import { SectionHeading } from "@/components/site/PageHero";
import { PersonCard } from "@/components/site/PersonCard";
import { coordinators, members } from "@/data/site";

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
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="sr-only">Pesquisadores</h1>
      <section>
        <SectionHeading
          eyebrow="Liderança"
          title="Coordenação"
          aside={`${coordinators.length} ${coordinators.length === 1 ? "coordenador" : "coordenadores"}`}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coordinators.map((person) => (
            <PersonCard key={person.email} person={person} />
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionHeading
          eyebrow="Atual"
          title="Membros Ativos"
          aside={`${members.length} ${members.length === 1 ? "membro" : "membros"}`}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((person) => (
            <PersonCard key={person.email} person={person} />
          ))}
        </div>
      </section>
    </div>
  );
}
