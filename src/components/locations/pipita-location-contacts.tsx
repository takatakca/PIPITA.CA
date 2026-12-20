import { Link } from "@tanstack/react-router";
import { brandPhone, getBrand } from "@/config/brands";
import {
  PIPITA_LOCATION_HOURS,
  PIPITA_LOCATIONS,
  piPitaDirections,
} from "@/config/pipita-locations";
import { usePPP } from "@/context/ppp-store";

export function PiPitaLocationContacts({ onDetails }: { onDetails?: () => void } = {}) {
  const { t } = usePPP();
  const phone = brandPhone(getBrand("pipita"));
  const { opens, closes } = PIPITA_LOCATION_HOURS;

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {PIPITA_LOCATIONS.map((location) => (
        <li className="space-y-2 border border-border bg-card p-5" key={location.slug}>
          <h2 className="font-display text-2xl uppercase">{location.name}</h2>
          <address className="not-italic">
            {location.address}, Montréal, QC {location.postalCode}
          </address>
          <p>
            {opens}–{closes} · {t("Daily", "Tous les jours", "Todos los días")}
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="font-semibold text-primary underline" href={"tel:" + phone.e164}>
              {phone.display}
            </a>
            <a className="font-semibold text-primary underline" href={piPitaDirections(location)}>
              {t("Directions", "Itinéraire", "Cómo llegar")}
            </a>
            <Link
              to="/locations/$slug"
              params={{ slug: location.slug }}
              onClick={onDetails}
              className="font-semibold text-primary underline"
            >
              {t("Location details", "Détails de la succursale", "Detalles de la sucursal")}
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
