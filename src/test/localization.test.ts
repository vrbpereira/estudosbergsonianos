import { describe, expect, it } from "vitest";
import { languages, researchLines, readings, ui, group, members, coordinators, meeting, extension, startingPoints, navItems, translations, contact } from "@/data/site";
import { localize, normalizeLanguage, translate } from "@/components/site/localization";

describe("Idiomas do site", () => {
  it("oferece os cinco idiomas solicitados", () => {
    expect(languages.map((item) => item.code)).toEqual(["pt-BR", "en", "fr", "it", "es"]);
    expect(normalizeLanguage("unknown")).toBe("pt-BR");
  });

  for (const [code, expected] of [["en", "To be defined"], ["fr", "À définir"], ["it", "Da definire"], ["es", "Por definir"]]) {
    it(`traduz os textos e preserva os estados de leitura em ${code}`, () => {
      const lines = localize(researchLines, code ?? "");
      expect(lines.every((line) => line.summary === expected && line.description === expected)).toBe(true);
      expect(localize(readings, code ?? "").map((item) => item.statusId)).toEqual(["completed", "current", "planned"]);
      expect(localize(ui, code ?? "").text27).not.toBe(ui.text27);
      expect(translate("Introdução à Metafísica", code ?? "")).not.toBe("Introdução à Metafísica");
    });
  }

  it("cobre os textos editáveis sem traduzir nomes e dados institucionais", () => {
    const ignored = new Set([group.location, meeting.format, ...members.map((item) => item.name), ...coordinators.map((item) => item.name)]);
    function check(value: unknown) {
      if (typeof value === "string" && /[A-Za-zÀ-ÿ]/.test(value) && !ignored.has(value) && !value.includes("@") && !value.startsWith("/") && !["GIEB", "science", "neuro", "education", "aesthetics", "contemporary", "completed", "current", "planned"].includes(value)) {
        const base = value.replace(/ \(\d{4}\)$/, "");
        expect(translations[base], base).toHaveLength(4);
      } else if (Array.isArray(value)) value.forEach(check);
      else if (value !== null && typeof value === "object") Object.values(value).forEach(check);
    }
    check({ group, members, coordinators, meeting, extension, startingPoints, readings, researchLines, navItems, ui, contact });
  });
});
