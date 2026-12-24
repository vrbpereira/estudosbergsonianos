import { languages, translations } from "@/data/site";

export function normalizeLanguage(value?: string) {
  return languages.find((language) => language.code === value)?.code ?? "pt-BR";
}

export function translate(text: string, language: string): string {
  const index = languages.findIndex((item) => item.code === language) - 1;
  if (index < 0) return text;
  const direct = translations[text]?.[index];
  if (direct) return direct;
  const dated = text.match(/^(.*)( \(\d{4}\))$/);
  if (dated?.[1] && dated[2]) return translate(dated[1], language) + dated[2];
  return text;
}

export function localize<T>(value: T, language: string): T {
  if (typeof value === "string") return translate(value, language) as T;
  if (Array.isArray(value)) return value.map((item) => localize(item, language)) as T;
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, language)])) as T;
  }
  return value;
}
