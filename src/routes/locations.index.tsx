import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PitaHeader } from "@/components/layout/pita-header";
import { PitaFooter } from "@/components/layout/pita-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePita } from "@/context/pita-store";
import { canOrder, comingSoonLocations, openLocations, pastLocations } from "@/config/locations";
import { formatLocationHours } from "@/config/location-hours";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "Pi Pita Locations | Montréal & Area" },
      {
        name: "description",
        content:
          "See Pi Pita addresses, hours and phone numbers in Montréal. Call to confirm pickup in NDG. Saint-Léonard offers counter service only.",
      },
      { property: "og:title", content: "Pi Pita Locations" },
      {
        property: "og:description",
        content:
          "Check Pi Pita hours and directions in NDG and Saint-Léonard. Saint-Léonard offers counter service only.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/locations") },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/locations") }],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const { t } = usePita();

  return (
    <div className="min-h-dvh bg-background pb-20 lg:pb-0">
      <PitaHeader />
      <main className="mx-auto max-w-[110rem] px-3 pt-24 sm:px-6 lg:pt-28">
        <h1 className="font-display text-5xl uppercase leading-[0.85] sm:text-7xl">
          {t("Our locations", "Nos emplacements", "Nuestras sucursales")}
        </h1>
        <Section
          title={t("Addresses and hours", "Adresses et horaires", "Direcciones y horarios")}
          locations={openLocations}
          badgeClass="border-primary text-primary"
        />
        <Section
          title={t("Coming soon", "Bientôt ouvert", "Próxima apertura")}
          locations={comingSoonLocations}
          badgeClass="border-accent text-accent"
        />
        <Section
          title={t("Past locations", "Anciens emplacements", "Antiguas sucursales")}
          locations={pastLocations}
          badgeClass="border-border text-muted-foreground"
        />
      </main>
      <PitaFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}

function Section({
  title,
  locations,
  badgeClass,
}: {
  title: string;
  locations: typeof openLocations;
  badgeClass: string;
}) {
  const { t, lang } = usePita();
  if (locations.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl uppercase leading-none">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="font-display text-xl uppercase leading-tight">{l.neighborhood}</p>
              <span className={`border px-2 py-1 text-xs font-semibold ${badgeClass}`}>
                {l.lifecycleStatus === "open"
                  ? formatLocationHours(l.openingHours, lang) ||
                    t("Hours unavailable", "Horaire non disponible", "Horario no disponible")
                  : l.lifecycleStatus === "coming_soon"
                    ? t("Coming soon", "Bientôt", "Próximamente")
                    : t("Closed", "Fermé", "Cerrado")}
              </span>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province}) {l.postalCode ?? ""}
              </span>
            </p>
            {l.lifecycleStatus === "open" && (
              <p className="mt-3 text-sm leading-relaxed">
                {t(l.seo.descriptionEn, l.seo.descriptionFr, l.seo.descriptionEs)}
              </p>
            )}
            <Link
              to="/locations/$slug"
              params={{ slug: l.slug }}
              className="mt-3 inline-block border border-border px-4 py-2 text-xs font-bold uppercase tracking-widest focus-pita hover:border-primary"
            >
              {canOrder(l)
                ? t("Ordering options", "Options de commande", "Opciones de pedido")
                : t("View details", "Voir les détails", "Ver detalles")}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
