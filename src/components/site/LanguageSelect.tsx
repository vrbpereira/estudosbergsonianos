import { useNavigate } from "@tanstack/react-router";
import { Languages } from "lucide-react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { languages } from "@/data/site";
import { useSite } from "./useSite";

export function LanguageSelect() {
  const { language, ui } = useSite();
  const navigate = useNavigate({ from: "__root__" });
  return (
    <Select value={language} onValueChange={(lang) => void navigate({ search: (previous) => ({ ...previous, lang }) })}>
      <SelectTrigger aria-label={ui.language} className="w-24 gap-2 border-border bg-background shadow-none">
        <Languages className="size-4 shrink-0" />
        <SelectValue>{languages.find((item) => item.code === language)?.short}</SelectValue>
      </SelectTrigger>
      <SelectContent>{languages.map((item) => <SelectItem key={item.code} value={item.code}>{item.label}</SelectItem>)}</SelectContent>
    </Select>
  );
}
