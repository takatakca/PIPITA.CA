export const PIPITA_LOCATIONS = [
  {
    slug: "ndg",
    name: "Notre-Dame-de-Grâce",
    address: "6280 Av. Somerled",
    postalCode: "H3X 2B6",
    detail: {
      en: "Pi Pita NDG is at 6280 Somerled Avenue. On2GO lists 6284. Call before ordering to confirm where to pick up your food.",
      fr: "Pi Pita NDG est au 6280, avenue Somerled. On2GO indique le 6284. Appelez avant de commander pour confirmer le lieu de ramassage.",
      es: "Pi Pita NDG está en el 6280 de la avenida Somerled. On2GO indica el 6284. Llame antes de hacer su pedido para confirmar dónde recogerlo.",
    },
  },
  {
    slug: "saint-leonard",
    name: "Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    postalCode: "H1S 1M4",
    detail: {
      en: "Pi Pita Saint-Léonard offers counter service only. Call to check today’s menu and prices before you visit.",
      fr: "Pi Pita Saint-Léonard offre le service au comptoir seulement. Appelez pour connaître le menu et les prix du jour avant de vous déplacer.",
      es: "Pi Pita Saint-Léonard solo atiende en el mostrador. Llame antes de venir para consultar el menú y los precios del día.",
    },
  },
] as const;

export type PiPitaLocation = (typeof PIPITA_LOCATIONS)[number];

export const PIPITA_LOCATION_HOURS = { opens: "11:00", closes: "23:00" } as const;

export function piPitaDirections(location: PiPitaLocation) {
  const address = "Pi Pita, " + location.address + ", Montréal, QC " + location.postalCode;
  return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address);
}
