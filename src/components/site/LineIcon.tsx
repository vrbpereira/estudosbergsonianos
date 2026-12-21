import { Atom, Brain, GraduationCap, Palette, Waypoints } from "lucide-react";

import type { ResearchLineIcon } from "@/data/site";

const icons = {
  science: Atom,
  neuro: Brain,
  education: GraduationCap,
  aesthetics: Palette,
  contemporary: Waypoints,
} satisfies Record<ResearchLineIcon, typeof Atom>;

export function LineIcon({ icon }: { icon: ResearchLineIcon }) {
  const Icon = icons[icon];
  return (
    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-accent text-primary">
      <Icon className="size-5" />
    </span>
  );
}
