import { useSearch } from "@tanstack/react-router";
import * as site from "@/data/site";
import { localize, normalizeLanguage } from "./localization";

export function useSite() {
  const search = useSearch({ strict: false });
  const language = normalizeLanguage(search.lang);
  return {
    language,
    ...localize({
      group: site.group,
      coordinators: site.coordinators,
      members: site.members,
      researchLines: site.researchLines,
      meeting: site.meeting,
      readings: site.readings,
      extension: site.extension,
      startingPoints: site.startingPoints,
      navItems: site.navItems,
      ui: site.ui,
      social: site.social,
      contact: site.contact,
    }, language),
  };
}
