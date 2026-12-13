const { test, expect } = require("@playwright/test");

test("la página principal muestra el acceso a explorar servicios", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: /Cuida a tu mascota/ }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Explorar servicios/ })).toBeVisible();
});

test("el acceso de demostración abre el panel del propietario", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("button", { name: "Entrar como propietario" }).click();

  await expect(page).toHaveURL(/\/propietario\/?$/);
  await expect(page.getByText("Panel del propietario")).toBeVisible();
});