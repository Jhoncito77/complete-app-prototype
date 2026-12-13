const { test, expect } = require("@playwright/test");

test("la página principal muestra el acceso a explorar servicios", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Cuida a tu mascota/ })).toBeVisible();
  // Hay varios enlaces "Explorar servicios" (cabecera, hero, pie): acotamos al contenido principal.
  await expect(
    page.getByRole("main").getByRole("link", { name: /Explorar servicios/ }),
  ).toBeVisible();
});

test("el acceso de demostración abre el panel del propietario", async ({ page }) => {
  await page.goto("/login");
  // Esperar a que React hidrate la página; si no, el clic se pierde.
  await page.waitForLoadState("networkidle");

  const entrar = page.getByRole("button", { name: "Entrar como propietario" });
  await expect(async () => {
    await entrar.click();
    await expect(page).toHaveURL(/\/propietario\/?$/, { timeout: 2000 });
  }).toPass({ timeout: 20_000 });

  await expect(page.getByText("Panel del propietario")).toBeVisible();
});
