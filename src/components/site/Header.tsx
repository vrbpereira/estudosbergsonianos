import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "./LogoMark";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelect } from "./LanguageSelect";
import { useSite } from "./useSite";

export function Header() {
  const [open, setOpen] = useState(false);
  const { group, navItems, ui } = useSite();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
          <Link to="/" onClick={() => setOpen(false)} className="flex min-w-0 basis-full items-center gap-3 sm:flex-1 sm:basis-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <LogoMark className="size-9 shrink-0 sm:size-11" />
            <span className="min-w-0 break-words font-display text-base font-bold leading-snug sm:text-xl lg:text-[1.375rem]">{group.name}</span>
          </Link>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <LanguageSelect />
            <ThemeToggle />
            <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="menu-movel" aria-label={open ? ui.closeMenu : ui.openMenu} className="inline-flex size-9 items-center justify-center rounded-md text-foreground hover:bg-secondary md:hidden">
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        <nav aria-label={ui.navigation} className="hidden flex-wrap items-center justify-end gap-x-8 gap-y-1 border-t border-border py-2 md:flex">
          {navItems.map((item) => <Link key={item.to} to={item.to} activeOptions={{ exact: true }} className="border-b-2 border-transparent py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "border-primary! text-primary!" }}>{item.label}</Link>)}
        </nav>
        {open ? <nav id="menu-movel" aria-label={ui.mobileNavigation} className="border-t border-border py-3 text-right md:hidden"><ul>{navItems.map((item) => <li key={item.to}><Link to={item.to} activeOptions={{ exact: true }} onClick={() => setOpen(false)} className="block rounded-sm px-2 py-3 text-base font-medium text-muted-foreground" activeProps={{ className: "text-primary!" }}>{item.label}</Link></li>)}</ul></nav> : null}
      </div>
    </header>
  );
}
