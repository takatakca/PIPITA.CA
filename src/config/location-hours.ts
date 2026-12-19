import type { RestaurantLocation } from "./locations";

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function openingHoursSpecification(hours: RestaurantLocation["openingHours"]) {
  return weekdays.flatMap((day) =>
    (hours?.[day.toLowerCase()] ?? []).map(({ opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    })),
  );
}

export function formatLocationHours(
  hours: RestaurantLocation["openingHours"],
  lang: "en" | "fr" | "es",
) {
  if (!hours) return "";
  const days = weekdays.map((day) =>
    hours[day.toLowerCase()]?.map(({ opens, closes }) => `${opens}–${closes}`).join(", "),
  );
  const first = days[0];
  if (first && days.every((day) => day === first)) {
    const daily = { en: "Every day", fr: "Tous les jours", es: "Todos los días" };
    return `${daily[lang]} · ${first}`;
  }
  const formatter = new Intl.DateTimeFormat(lang, { weekday: "short", timeZone: "UTC" });
  // January 1, 2024 was a Monday. Only the weekday is formatted.
  return days
    .flatMap((periods, index) => {
      if (periods === undefined) return [];
      const day = formatter.format(new Date(Date.UTC(2024, 0, 1 + index)));
      return [`${day} ${periods || { en: "closed", fr: "fermé", es: "cerrado" }[lang]}`];
    })
    .join(" · ");
}
