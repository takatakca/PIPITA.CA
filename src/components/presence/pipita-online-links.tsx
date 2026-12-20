import { useOrderingChannels } from "@/context/brand";
import { usePPP } from "@/context/ppp-store";
import { trackExternalOrder } from "@/lib/analytics";

const PIPITA_MAP =
  "https://www.google.com/maps/place/Pi+Pita+Montreal+NOTRE+DAME+DE+GRACE/@45.4706363,-73.6353467,17z";
const PIPITA_TIKTOK = "https://www.tiktok.com/@pipita.ca";

export function PiPitaOnlineLinks() {
  const { lang, t } = usePPP();
  const channels = useOrderingChannels(lang);

  return (
    <ul className="space-y-3">
      {channels.map((channel) => (
        <li key={channel.id}>
          <a
            className="font-bold text-primary"
            href={channel.orderingUrl}
            onClick={() => trackExternalOrder(channel.id)}
          >
            {channel.name}
          </a>
        </li>
      ))}
      <li>
        <a className="font-bold text-primary" href={PIPITA_MAP}>
          {t("Find us on Google Maps", "Nous trouver sur Google Maps", "Ver en Google Maps")}
        </a>
      </li>
      <li>
        <a className="font-bold text-primary" href={PIPITA_TIKTOK}>
          TikTok
        </a>
      </li>
    </ul>
  );
}
