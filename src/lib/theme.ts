import { useSyncExternalStore } from "react";

/**
 * Tema claro/oscuro.
 *
 * - La preferencia ("light" | "dark" | "system") vive en localStorage.
 * - El tema efectivo se aplica como clase `.dark` en <html>; los colores salen de
 *   los tokens de src/styles.css, así que ningún componente conoce el tema.
 * - `THEME_INIT_SCRIPT` corre antes de hidratar (ver __root.tsx) para evitar el
 *   parpadeo de tema claro al cargar con la preferencia oscura.
 */

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "petcare-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

export const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Oscuro" },
  { value: "system", label: "Sistema" },
];

/** Script inline para <head>. Debe mantenerse equivalente a `applyTheme`. */
export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});var d=p==="dark"||(p!=="light"&&window.matchMedia(${JSON.stringify(
  DARK_QUERY,
)}).matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (preference === "system") return systemPrefersDark ? "dark" : "light";
  return preference;
}

function systemPrefersDark(): boolean {
  return typeof window !== "undefined" && window.matchMedia(DARK_QUERY).matches;
}

export function readStoredTheme(): ThemePreference {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(raw) ? raw : "system";
  } catch {
    return "system";
  }
}

export function applyTheme(preference: ThemePreference) {
  const resolved = resolveTheme(preference, systemPrefersDark());
  const root = document.documentElement;
  root.classList.toggle("dark", resolved === "dark");
  root.style.colorScheme = resolved;
}

export function setTheme(preference: ThemePreference) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    /* almacenamiento no disponible: el tema solo dura esta visita */
  }
  currentPreference = preference;
  applyTheme(preference);
  listeners.forEach((l) => l());
}

let currentPreference: ThemePreference | null = null;
const listeners = new Set<() => void>();

function getPreference(): ThemePreference {
  if (currentPreference === null) currentPreference = readStoredTheme();
  return currentPreference;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const media = window.matchMedia(DARK_QUERY);
  const onSystemChange = () => {
    if (getPreference() === "system") applyTheme("system");
    listener();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key !== THEME_STORAGE_KEY) return;
    currentPreference = readStoredTheme();
    applyTheme(currentPreference);
    listener();
  };
  media.addEventListener("change", onSystemChange);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    media.removeEventListener("change", onSystemChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** Preferencia elegida por la persona (claro, oscuro o sistema). */
export function useThemePreference(): ThemePreference {
  return useSyncExternalStore(subscribe, getPreference, () => "system");
}

/** Tema que realmente se está mostrando (nunca "system"). */
export function useResolvedTheme(): ResolvedTheme {
  return useSyncExternalStore(
    subscribe,
    () => resolveTheme(getPreference(), systemPrefersDark()),
    () => "light",
  );
}
