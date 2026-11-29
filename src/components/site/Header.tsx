import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CATEGORIES } from "@/lib/catalog";
import { STORE } from "@/lib/store-config";
import { formatEUR } from "@/lib/format";
import { useShop } from "@/lib/shop-store";
import { Logo } from "./Logo";
import { LocaleSelector } from "./LocaleSelector";

export function SearchBox({ autoFocus, defaultValue = "" }: { autoFocus?: boolean; defaultValue?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState(defaultValue);
  function submit(e: FormEvent) {
    e.preventDefault();
    navigate({ to: "/buscar", search: { q: q.trim() || undefined } });
  }
  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor="site-search" className="sr-only">Buscar productos</label>
      <input
        id="site-search"
        autoFocus={autoFocus}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="¿Qué estás buscando?"
        className="h-11 w-full rounded-full border border-input bg-card pl-4 pr-12 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
      <Button variant="unstyled" type="submit" aria-label="Buscar" className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Search className="h-4 w-4" />
      </Button>
    </form>
  );
}

function IconLink({ to, label, count, children }: { to: "/favoritos" | "/carrito" | "/cuenta"; label: string; count?: number; children: React.ReactNode }) {
  return (
    <Link to={to} aria-label={label} className="relative flex h-10 w-10 items-center justify-center rounded-full text-foreground transition hover:bg-secondary">
      {children}
      {count ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export function Header() {
  const { count, favorites } = useShop();
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="bg-wine text-wine-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 overflow-x-auto px-4 py-2 text-xs scrollbar-none">
          <span className="whitespace-nowrap">Mr Guarda Chuva · Colección europea</span>
          <span className="whitespace-nowrap text-gold">·</span>
          <LocaleSelector />
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Logo className="shrink-0" />
        <div className="hidden flex-1 md:block md:px-6">
          <SearchBox />
        </div>
        <nav className="ml-auto flex items-center gap-1" aria-label="Accesos rápidos">
          <span className="hidden md:inline-flex"><IconLink to="/cuenta" label="Mi cuenta"><User className="h-5 w-5" /></IconLink></span>
          <IconLink to="/favoritos" label="Favoritos" count={favorites.length}><Heart className="h-5 w-5" /></IconLink>
          <IconLink to="/carrito" label="Carrito" count={count}><ShoppingBag className="h-5 w-5" /></IconLink>
        </nav>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <SearchBox />
      </div>
      <nav aria-label="Categorías" className="hidden border-t border-border md:block">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-2.5 text-sm scrollbar-none">
          <li>
            <Link to="/recomendar" className="whitespace-nowrap font-semibold text-primary">✨ Ayúdame a elegir</Link>
          </li>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                to="/categoria/$slug"
                params={{ slug: c.urlSlug }}
                className="whitespace-nowrap text-muted-foreground transition hover:text-primary"
                activeProps={{ className: "whitespace-nowrap font-semibold text-primary" }}
              >
                {c.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
