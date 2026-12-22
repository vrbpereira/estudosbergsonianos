import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHeading } from "@/components/site/PageHero";
import { extension, startingPoints } from "@/data/site";

const description =
  "Divulgação, atividades abertas à comunidade e sugestões de leitura para quem quer começar a ler Henri Bergson com o GIEB.";

export const Route = createFileRoute("/alem-da-pesquisa")({
  head: () => ({
    meta: [
      { title: "Além da Pesquisa — GIEB" },
      { name: "description", content: description },
      { property: "og:title", content: "Além da Pesquisa — GIEB" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AlemDaPesquisa,
});

function AlemDaPesquisa() {
  return (
    <>
      <PageHero
        eyebrow="Além da Pesquisa"
        title="Além da Pesquisa"
        lead="Divulgação filosófica, atividades de extensão e portas de entrada para a obra de Bergson."
      />

      <div className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <section>
            <SectionHeading eyebrow="Bergson fora da sala" title={extension.title} />
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">{extension.description}</p>
          </section>

          <section className="mt-20">
            <SectionHeading eyebrow="Para começar" title="Por onde começar a ler Bergson" />
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {startingPoints.map((book, index) => (
                <li key={book.title} className="rounded-2xl border border-border bg-card p-6">
                  <p className="font-mono text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")} · {book.year}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">{book.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{book.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}
