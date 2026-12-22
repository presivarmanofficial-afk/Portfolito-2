import { test, expect } from "@playwright/test";

for (const width of [360, 375, 390, 768, 1024, 1440, 1920]) {
  test(`portfolio layout at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Sangeetha K.", exact: true })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
    for (const id of ["about", "skills", "projects", "education", "contact"]) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await expect(page.locator(`#${id} h2`)).toBeVisible();
    }
    await expect(page.getByText("Under Development", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: /sangeethakaliraj94@gmail.com/ })).toHaveAttribute("href", "mailto:sangeethakaliraj94@gmail.com");
    await expect(page.getByRole("link", { name: /9344543446/ })).toHaveAttribute("href", "tel:9344543446");
    expect(errors).toEqual([]);
  });
}

test("mobile navigation opens and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeVisible();
});
