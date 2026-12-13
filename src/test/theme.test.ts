import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  THEME_INIT_SCRIPT,
  THEME_STORAGE_KEY,
  applyTheme,
  isThemePreference,
  readStoredTheme,
  resolveTheme,
  setTheme,
} from "@/lib/theme";

function mockSystemDark(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

describe("Tema claro/oscuro", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = "";
    document.documentElement.style.colorScheme = "";
    mockSystemDark(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("resuelve 'system' según la preferencia del sistema y respeta la elección explícita", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("ignora valores guardados inválidos y usa 'system'", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "azul");
    expect(isThemePreference("azul")).toBe(false);
    expect(readStoredTheme()).toBe("system");
  });

  it("setTheme guarda la preferencia y aplica la clase `dark` en <html>", () => {
    setTheme("dark");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.style.colorScheme).toBe("dark");

    setTheme("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.style.colorScheme).toBe("light");
  });

  it("en 'system' sigue al sistema operativo", () => {
    mockSystemDark(true);
    applyTheme("system");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("el script anti-parpadeo aplica lo mismo que applyTheme", () => {
    const run = () => new Function(THEME_INIT_SCRIPT)();

    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    mockSystemDark(true);
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(false);

    window.localStorage.removeItem(THEME_STORAGE_KEY);
    run();
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
