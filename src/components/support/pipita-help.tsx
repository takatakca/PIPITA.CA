import { Link } from "@tanstack/react-router";
import { usePPP } from "@/context/ppp-store";

export function PiPitaHelp() {
  const { t } = usePPP();
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-24 sm:px-6">
      <h1 className="font-display text-4xl uppercase sm:text-6xl">
        {t("Pi Pita help centre", "Centre d’aide Pi Pita", "Ayuda de Pi Pita")}
      </h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        <li className="space-y-2 border border-border bg-card p-5">
          <Link className="font-semibold text-primary underline" to="/track">
            {t("Track an order", "Suivre une commande", "Seguir un pedido")}
          </Link>
          <p>
            {t(
              "Use your Pi Pita receipt for a direct order. For a marketplace order, use the order history in that app.",
              "Utilisez votre reçu Pi Pita pour une commande directe. Pour une commande sur une plateforme, consultez son historique.",
              "Utilice el recibo de Pi Pita para un pedido directo. Para un pedido hecho en una plataforma, consulte el historial de esa aplicación.",
            )}
          </p>
        </li>
        <li className="space-y-2 border border-border bg-card p-5">
          <Link className="font-semibold text-primary underline" to="/contact">
            {t("Contact Pi Pita", "Joindre Pi Pita", "Contactar a Pi Pita")}
          </Link>
          <p>
            {t(
              "Find a restaurant’s phone number and the contact for general questions.",
              "Trouvez le numéro du restaurant et les coordonnées pour les questions générales.",
              "Encuentre el teléfono del restaurante y el contacto para consultas generales.",
            )}
          </p>
        </li>
        <li className="border border-border bg-card p-5">
          <Link className="font-semibold text-primary underline" to="/faq">
            {t("Frequently asked questions", "Questions fréquentes", "Preguntas frecuentes")}
          </Link>
        </li>
        <li className="border border-border bg-card p-5">
          <Link className="font-semibold text-primary underline" to="/locations">
            {t("Locations and hours", "Emplacements et horaires", "Sucursales y horarios")}
          </Link>
        </li>
      </ul>
    </article>
  );
}
