import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, MapPin, Menu, Mic, Search, User, X } from "lucide-react";
import { usePita, useSelectedRestaurantLocation } from "@/context/pita-store";
import { useBrand, useOrderingChannels } from "@/context/brand";
import { KITCHENS } from "@/config/brands";
import { trackExternalOrder, trackSocialLink } from "@/lib/analytics";
import { pitaSocials } from "@/components/home/follow-pita";
import { PitaLogo } from "@/components/brand/pita-logo";
import { backendEnabled } from "@/lib/customer/repositories";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { trackSupportRouted } from "@/lib/analytics";

import type { TranslationKey } from "@/i18n";

const navItems: Array<{ key: TranslationKey; href: string }> = [
  { key: "navigation.deals", href: "/offers" },
  { key: "navigation.rewards", href: "/rewards" },
  { key: "navigation.locations", href: "/locations" },
  { key: "navigation.franchise", href: "#franchise" },
  { key: "navigation.aroundTheWeb", href: "/around-the-web" },
];

const mobileRoutes = [
  { key: "navigation.fullMenu", to: "/menu" },
  { key: "navigation.trackOrder", to: "/track" },
  { key: "navigation.giftCards", to: "/gift-cards" },
  { key: "navigation.offers", to: "/offers" },
  { key: "navigation.help", to: "/help" },
  { key: "navigation.findUsOnline", to: "/connect" },
] as const satisfies ReadonlyArray<{ key: TranslationKey; to: string }>;

const mobileLinks: Array<{ key: TranslationKey; href: string }> = [
  { key: "navigation.deals", href: "/offers" },
  { key: "navigation.rewards", href: "/rewards" },
  { key: "navigation.locations", href: "/locations" },
  { key: "navigation.careers", href: "#franchise" },
  { key: "navigation.franchise", href: "#franchise" },
  { key: "navigation.contact", href: "#locations" },
  { key: "navigation.aroundTheWeb", href: "/around-the-web" },
];

export function PitaHeader() {
  const { mode, openSearch, openLocationSheet, openOrderSheet, t, tr } = usePita();
  const location = useSelectedRestaurantLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const brand = useBrand();
  const isPita = brand.id === "pipita";
  const { lang } = usePita();
  const orderingChannels = useOrderingChannels(lang);
  const kitchenLabel = isPita
    ? "NDG"
    : brand.kitchens.map((k) => KITCHENS[k.kitchen].labelFr).join(" · ");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      {/* Utility strip — location + mode always visible, marketplaces secondary */}
      <div className="hidden border-b border-border bg-background lg:block">
        <div className="mx-auto flex h-8 max-w-[110rem] items-center gap-4 px-4 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted-foreground sm:px-6">
          {/* Pi Pita's store picker; a franchise domain shows its own kitchens instead. */}
          {isPita ? (
            <button
              onClick={openLocationSheet}
              className="flex items-center gap-1.5 hover:text-foreground focus-pita"
            >
              <MapPin className="h-3 w-3 text-primary" />
              {location?.neighborhood ?? tr("navigation.chooseLocation")}
              <ChevronDown className="h-3 w-3" />
            </button>
          ) : (
            <a
              href="/#a-propos"
              className="flex items-center gap-1.5 hover:text-foreground focus-pita"
            >
              <MapPin className="h-3 w-3 text-primary" />
              {kitchenLabel}
            </a>
          )}
          <span className="text-border">/</span>
          <button onClick={openOrderSheet} className="hover:text-foreground focus-pita">
            {mode === "pickup" ? tr("navigation.pickup") : tr("navigation.delivery")}
          </button>
          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/track"
              onClick={() => trackSupportRouted("track_order")}
              className="hover:text-foreground focus-pita"
            >
              {tr("navigation.trackOrder")}
            </Link>
            <button onClick={openOrderSheet} className="hover:text-foreground focus-pita">
              {tr("navigation.otherWaysToOrder")}
            </button>
            <LanguageSwitcher variant="compact" />
          </div>
        </div>
      </div>

      <div
        className={`transition-colors duration-200 ${
          scrolled
            ? "border-b border-border bg-background/95 backdrop-blur-xl"
            : "bg-background/70 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto grid h-14 max-w-[110rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 sm:px-6 lg:h-16 lg:gap-4">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 focus-pita"
            aria-label={brand.name}
          >
            <PitaLogo variant="header" />
            <span className="hidden font-display text-lg uppercase leading-none tracking-wide sm:inline">
              {brand.name}
              <span className="block text-[0.55rem] tracking-[0.3em] text-muted-foreground">
                {kitchenLabel}
              </span>
            </span>
          </Link>

          <nav className="hidden min-w-0 items-center gap-5 lg:flex">
            <Link
              to="/menu"
              className="font-display text-sm uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-pita"
            >
              {tr("navigation.menu")}
            </Link>
            <Link
              to="/gift-cards"
              className="font-display text-sm uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-pita"
            >
              {tr("navigation.giftCards")}
            </Link>
            <Link
              to="/marques"
              className="font-display text-sm uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-pita"
            >
              {t("Our restaurants", "Nos restaurants", "Restaurantes")}
            </Link>
            {(isPita ? navItems : []).map((item) => (
              <a
                key={item.key + item.href}
                href={item.href}
                className="font-display text-sm uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground focus-pita"
              >
                {tr(item.key)}
              </a>
            ))}
          </nav>

          {/* Mobile: location chip lives in the bar so it is never lost (Pi Pita); a franchise shows its name. */}
          {isPita ? (
            <button
              onClick={openLocationSheet}
              className="flex min-w-0 items-center gap-1.5 border border-border px-2 py-1.5 text-left lg:hidden focus-pita"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate text-[0.65rem] font-bold uppercase tracking-widest">
                {location?.neighborhood ?? t("Location", "Emplacement", "Sucursal")}
              </span>
            </button>
          ) : (
            <span className="min-w-0 truncate font-display text-base uppercase leading-none sm:hidden">
              {brand.name}
            </span>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => openSearch()}
              aria-label={t("Search the menu", "Rechercher au menu", "Buscar en el menú")}
              className="inline-flex h-9 items-center gap-2 border border-border px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-pita lg:h-10 lg:px-3"
            >
              <Search className="h-4 w-4" />
              <span className="hidden lg:inline">{t("Search food", "Chercher", "Buscar")}</span>
              <Mic className="hidden h-4 w-4 text-primary lg:inline" />
            </button>
            {backendEnabled && (
              <Link
                to="/account/sign-in"
                search={{ returnTo: "/account" }}
                aria-label={tr("common.signIn")}
                className="hidden h-10 items-center gap-2 border border-border px-3 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground focus-pita lg:inline-flex"
              >
                <User className="h-4 w-4" />
                {tr("common.signIn")}
              </Link>
            )}
            <button
              onClick={openOrderSheet}
              className="hidden h-10 items-center bg-primary px-5 font-display text-lg uppercase leading-none text-primary-foreground focus-pita lg:inline-flex"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              {tr("navigation.orderNow")}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={t("Open menu", "Ouvrir le menu", "Abrir el menú")}
              aria-expanded={open}
              className="inline-flex h-9 w-9 items-center justify-center border border-border focus-pita lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-border bg-background px-4 pb-8 pt-4 lg:hidden">
          <button
            onClick={() => {
              setOpen(false);
              openOrderSheet();
            }}
            className="w-full bg-primary py-3.5 font-display text-2xl uppercase leading-none text-primary-foreground focus-pita"
          >
            {tr("navigation.orderNow")}
          </button>
          <div className="mt-4 divide-y divide-border border-y border-border">
            <Link
              to="/order"
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl uppercase leading-none focus-pita"
            >
              {t("Order online", "Commander en ligne", "Pedir en línea")}
            </Link>
            {mobileRoutes.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl uppercase leading-none focus-pita"
              >
                {tr(item.key)}
              </Link>
            ))}
            <Link
              to="/marques"
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-2xl uppercase leading-none focus-pita"
            >
              {t("Our restaurants", "Nos restaurants", "Restaurantes")}
            </Link>
            {(isPita ? mobileLinks : []).map((item) => (
              <a
                key={item.key + item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-display text-2xl uppercase leading-none focus-pita"
              >
                {tr(item.key)}
              </a>
            ))}
          </div>
          <p className="mt-5 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("Order online", "Commander en ligne", "Pedir en línea")}
          </p>
          <ul className="mt-2 grid grid-cols-3 gap-2">
            {orderingChannels.map((c) => (
              <li key={c.id}>
                <a
                  href={c.orderingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackExternalOrder(c.id)}
                  aria-label={c.labelEn}
                  className="flex h-full items-center justify-center border border-border p-2 focus-pita"
                >
                  <img src={c.logo ?? ""} alt={c.name} className="h-6 w-auto" />
                </a>
              </li>
            ))}
          </ul>
          {isPita && (
            <p className="mt-5 text-[0.6rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
              {t("Follow", "Suivre", "Síguenos")}
            </p>
          )}
          <ul className="mt-2 flex flex-wrap gap-2">
            {(isPita ? pitaSocials : []).map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSocialLink(s.id)}
                  aria-label={`Visit Pi Pita on ${s.name}`}
                  className="inline-flex items-center gap-1.5 border border-border px-3 py-2 text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground focus-pita"
                >
                  <s.Icon className="h-3.5 w-3.5 text-primary" />
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher variant="menu" className="mt-5" />
        </nav>
      )}
    </header>
  );
}
