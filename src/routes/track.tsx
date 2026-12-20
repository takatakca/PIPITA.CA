import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, Phone } from "lucide-react";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { SearchOverlay } from "@/components/search/search-overlay";
import { LocationSheet } from "@/components/layout/location-sheet";
import { OrderSheet } from "@/components/layout/order-sheet";
import { DirectOrderLookup } from "@/components/support/direct-order-lookup";
import { usePPP, useSelectedRestaurantLocation } from "@/context/ppp-store";
import { trackExternalOrder, trackProviderSelected } from "@/lib/analytics";
import { useBrand, useOrderingChannels } from "@/context/brand";
import { brandPhone, canOrderDirectly } from "@/config/brands";
import { currentBrand } from "@/lib/brand/current";
import { canonicalUrl } from "@/config/site";

export const Route = createFileRoute("/track")({
  head: () => {
    const brand = currentBrand();
    const name = brand.id === "ppp" ? "PPP Pizzeria Montréal" : brand.name;
    const title = "Track your order | " + name;
    const description = "Find the right place to check an order from " + name + ".";

    return {
      meta: [
        { title },
        {
          name: "description",
          content: description,
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: "Pick the way you ordered to find the right place to check its status.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/track") },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/track") }],
    };
  },
  component: TrackPage,
});

type Provider = "ppp_direct" | "phone" | "uber_eats" | "doordash" | "skip" | null;

function TrackPage() {
  const { lang, t, tr } = usePPP();
  const brand = useBrand();
  const location = useSelectedRestaurantLocation();
  const [provider, setProvider] = useState<Provider>(null);
  const directName = brand.id === "ppp" ? "PPP Direct" : brand.name + " Direct";
  const canTrackDirect = canOrderDirectly(brand);
  const marketplaceChannels = useOrderingChannels(lang).filter(
    (channel) => channel.id !== "direct" && channel.trackingUrl,
  );
  const marketplace = marketplaceChannels.find((channel) => channel.id === provider);
  const phone =
    brand.id === "ppp" ? location.lifecycleStatus === "open" && location.phone : brandPhone(brand);
  const options = [
    { key: "ppp_direct", en: directName, fr: directName },
    { key: "phone", en: "Phone", fr: "Téléphone" },
    { key: "uber_eats", en: "Uber Eats", fr: "Uber Eats" },
    { key: "doordash", en: "DoorDash", fr: "DoorDash" },
    { key: "skip", en: "Skip", fr: "Skip" },
  ] as const;

  const permittedOptions = options.filter(({ key }) =>
    key === "ppp_direct"
      ? canTrackDirect
      : key === "phone" || marketplaceChannels.some((channel) => channel.id === key),
  );

  function choose(p: Exclude<Provider, null>) {
    setProvider(p);
    trackProviderSelected(p);
  }

  return (
    <div className="min-h-screen bg-background pb-16 lg:pb-0">
      <PPPHeader />
      <main className="pt-14 lg:pt-24">
        <section className="border-b border-border bg-card/40">
          <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 sm:py-12">
            <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
              {t("Order status", "État de la commande", "Estado del pedido")}
            </p>
            <h1 className="mt-1 font-display text-4xl uppercase leading-none sm:text-7xl">
              {t("Track your order", "Suivre votre commande", "Sigue tu pedido")}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              {t(
                "Select how you ordered to find your receipt or contact the right team.",
                "Choisissez votre mode de commande pour retrouver votre reçu ou joindre la bonne équipe.",
                "Elige cómo hiciste el pedido para ver tu recibo o contactar con el equipo correspondiente.",
              )}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-[70rem] px-3 py-6 sm:px-6 lg:py-12">
          <p className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-muted-foreground">
            {t("How did you order?", "Comment avez-vous commandé?", "¿Cómo hiciste el pedido?")}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {permittedOptions.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-pressed={provider === p.key}
                onClick={() => choose(p.key)}
                className={`press-tap border px-3 py-3 text-center font-display text-sm uppercase leading-none focus-ppp ${
                  provider === p.key
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {t(p.en, p.fr, p.key === "phone" ? "Teléfono" : p.en)}
              </button>
            ))}
          </div>

          {provider === "ppp_direct" && canTrackDirect && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(directName + " orders", "Commandes " + directName, "Pedidos " + directName)}
              </h2>
              <DirectOrderLookup channelName={directName} />
              <div>
                <Link
                  to="/support"
                  className="inline-flex py-3 text-sm font-semibold underline focus-ppp"
                >
                  {tr("navigation.support")}
                </Link>
              </div>
            </div>
          )}

          {provider === "phone" && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t(
                  "Check a phone order",
                  "Suivre une commande téléphonique",
                  "Consultar un pedido telefónico",
                )}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  "Call the restaurant where you placed the order. Mention the location, the name on the order and when you called.",
                  "Appelez le restaurant où vous avez commandé. Précisez la succursale, le nom sur la commande et l’heure de votre appel.",
                  "Llama al restaurante donde hiciste el pedido. Indica la sucursal, el nombre del pedido y la hora de tu llamada.",
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {phone && (
                  <a
                    href={"tel:" + phone.e164}
                    className="press-tap inline-flex items-center gap-2 bg-primary px-4 py-3 font-display text-sm uppercase text-primary-foreground focus-ppp"
                  >
                    <Phone className="h-4 w-4" />
                    {brand.id === "ppp" && location.neighborhood} {phone.display}
                  </a>
                )}
                <Link
                  to={brand.id === "pipita" ? "/connect" : "/phone-order"}
                  className="press-tap inline-flex items-center gap-2 border border-border px-4 py-3 font-display text-sm uppercase hover:border-primary focus-ppp"
                >
                  {t(
                    "Phone ordering and hours",
                    "Commande par téléphone et horaires",
                    "Pedidos por teléfono y horarios",
                  )}
                </Link>
              </div>
            </div>
          )}

          {marketplace && provider !== "phone" && provider !== "ppp_direct" && provider !== null && (
            <div className="mt-8 border border-border p-5">
              <h2 className="font-display text-2xl uppercase leading-none">
                {t("Tracked on ", "Suivi sur ", "Seguimiento en ")}
                {marketplace.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                {t(
                  `Orders placed on ${marketplace.name} are tracked entirely in that app or on its website — ${brand.name} does not have access to live status for marketplace orders.`,
                  `Les commandes passées sur ${marketplace.name} se suivent dans l’application ou sur le site de cette plateforme.`,
                  `Consulta tu pedido de ${marketplace.name} en la aplicación o el sitio web de esa plataforma.`,
                )}
              </p>
              <a
                href={marketplace.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackExternalOrder(provider, location.id, "/track")}
                className="press-tap mt-5 inline-flex items-center gap-2 border border-border px-4 py-2.5 font-display text-sm uppercase leading-none hover:border-primary focus-ppp"
              >
                {t(
                  `Open ${marketplace.name} orders`,
                  `Ouvrir les commandes ${marketplace.name}`,
                  `Abrir los pedidos de ${marketplace.name}`,
                )}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
    </div>
  );
}
