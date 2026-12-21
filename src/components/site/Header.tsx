import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { group, navItems } from "@/data/site";
import { ConeMark } from "./ConeMark";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <ConeMark className="size-6 text-primary" />
          <span className="font-display text-xl font-extrabold tracking-tight">{group.acronym}</span>
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="border-b-2 border-transparent py-1.5 text-[0.9375rem] font-medium text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "border-primary! text-primary!" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="lg:ml-4">
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-secondary lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="menu-movel" aria-label="Principal (móvel)" className="border-t border-border lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-3 text-base font-medium text-muted-foreground hover:text-foreground"
                  activeProps={{ className: "text-primary!" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
