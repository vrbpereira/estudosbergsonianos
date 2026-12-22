import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function syncFavicon(dark: boolean) {
  document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute("href", dark ? "/favicon-white.png" : "/favicon.png");
}

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setDark(isDark);
    syncFavicon(isDark);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    syncFavicon(next);
    try {
      window.localStorage.setItem("gieb-theme", next ? "dark" : "light");
    } catch {
      // armazenamento indisponível: o tema vale só para esta visita
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Mudar para tema claro" : "Mudar para tema escuro"}
      className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
