import type { Availability, Provider } from "./types";

export const DEFAULT_AVAILABILITY: Availability = {
  always: true,
  days: [0, 1, 2, 3, 4, 5, 6],
  start: "00:00",
  end: "23:59",
};

export const WEEKDAYS = [
  { value: 1, label: "Lunes" },
  { value: 2, label: "Martes" },
  { value: 3, label: "Miércoles" },
  { value: 4, label: "Jueves" },
  { value: 5, label: "Viernes" },
  { value: 6, label: "Sábado" },
  { value: 0, label: "Domingo" },
];

export function providerAvailability(provider: Provider): Availability {
  return provider.availability ?? DEFAULT_AVAILABILITY;
}

export function isProviderAvailable(provider: Provider, date: Date, time: string): boolean {
  const availability = providerAvailability(provider);
  if (availability.always) return true;
  const day = date.getDay();
  return (
    availability.days.includes(day) &&
    time >= availability.start &&
    time < availability.end
  );
}

export function availabilityLabel(provider: Provider): string {
  const availability = providerAvailability(provider);
  if (availability.always) return "24/7";
  const days = WEEKDAYS.filter((day) => availability.days.includes(day.value))
    .map((day) => day.label)
    .join(", ");
  return `${days || "Sin días disponibles"}, ${availability.start}–${availability.end}`;
}
