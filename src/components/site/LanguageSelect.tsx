import { useNavigate } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { languages } from "@/data/site";
import { useSite } from "./useSite";

export function LanguageSelect() {
  const { language, ui } = useSite();
  const navigate = useNavigate({ from: "/" });

  return (
    <Select
      value={language}
      onValueChange={(lang) => void navigate({ search: (previous) => ({ ...previous, lang }) })}
    >
      <SelectTrigger aria-label={ui.language} className="h-9 w-24 gap-2 rounded-md border-border bg-background px-2 text-xs shadow-none">
        <Languages className="size-4 shrink-0" />
        <SelectValue>{languages.find((item) => item.code === language)?.short}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end">
        {languages.map((item) => <SelectItem key={item.code} value={item.code}>{item.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
