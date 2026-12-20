import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Receipt } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { defaultLocation } from "@/config/locations";
import { brandPhone } from "@/config/brands";
import { useBrand } from "@/context/brand";
import { currentBrand } from "@/lib/brand/current";
import { canonicalUrl } from "@/config/site";
import { DirectOrderLookup } from "@/components/support/direct-order-lookup";

export const Route = createFileRoute("/support/order")({
  head: () => {
    if (currentBrand().id === "pipita") {
      const title = "Order help | Pi Pita";
      const description =
        "Find a direct Pi Pita order using your receipt, or contact the restaurant.";
      const url = canonicalUrl("/support/order");
      return {
        meta: [
          { title },
          { name: "description", content: description },
          { property: "og:title", content: title },
          { property: "og:description", content: description },
          { property: "og:url", content: url },
        ],
        links: [{ rel: "canonical", href: url }],
      };
    }
    return {
      meta: [
        { title: "Order help | PPP Pizzeria Montréal" },
        {
          name: "description",
          content:
            "Look up a PPP order with your phone number and order number, or reach the restaurant directly for immediate help.",
        },
        { property: "og:title", content: "PPP order help" },
        {
          property: "og:description",
          content: "Find your PPP order or reach the restaurant directly.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/support/order") }],
    };
  },
  component: OrderSupportPage,
});

function OrderSupportPage() {
  const { t } = usePPP();
  const brand = useBrand();
  const isPiPita = brand.id === "pipita";
  const phone = isPiPita ? brandPhone(brand) : defaultLocation?.phone;

  return (
    <main className="pt-14 lg:pt-24">
      <section className="border-b border-border bg-gradient-to-b from-card/60 to-background">
        <div className="mx-auto max-w-[80rem] px-3 py-10 sm:px-6 sm:py-16">
          <p className="flex items-center gap-1.5 font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            <Receipt className="h-3.5 w-3.5" />
            {t("Order help", "Aide commande", "Ayuda con el pedido")}
          </p>
          <h1 className="mt-2 max-w-2xl font-display text-4xl uppercase leading-[0.9] sm:text-6xl">
            {t("Find your", "Trouvez votre", "Encuentre su")}{" "}
            <span className="text-flame">{t("order", "commande", "pedido")}</span>
          </h1>
        </div>
      </section>
      <section className="mx-auto max-w-[40rem] px-3 py-8 sm:px-6">
        {isPiPita ? <DirectOrderLookup channelName="Pi Pita Direct" /> : <DirectOrderLookup />}
        <div className="mt-6 border border-border bg-card p-4">
          <p className="font-display text-lg uppercase leading-none">
            {t("Talk to the restaurant", "Parler au restaurant", "Hable con el restaurante")}
          </p>
          {phone && (
            <a
              href={`tel:${phone.e164}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-flame"
            >
              <Phone className="h-4 w-4" />
              {phone.display}
            </a>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            {isPiPita
              ? t(
                  "For an order placed through a delivery app, check your order history in that app.",
                  "Pour une commande passée sur une application de livraison, consultez son historique.",
                  "Para un pedido hecho en una aplicación de entrega, consulte el historial de esa aplicación.",
                )
              : t(
                  "Ordered on Uber Eats, DoorDash or SkipTheDishes? Those orders are tracked in that app.",
                  "Commandé sur Uber Eats, DoorDash ou SkipTheDishes? Ces commandes se suivent dans l'application utilisée.",
                  "¿Pidió por Uber Eats, DoorDash o SkipTheDishes? Esos pedidos se siguen en esa aplicación.",
                )}
          </p>
          <Link to="/support" className="mt-3 inline-block text-sm underline">
            {t("Other help topics", "Autres sujets d'aide", "Otros temas de ayuda")}
          </Link>
        </div>
      </section>
    </main>
  );
}
