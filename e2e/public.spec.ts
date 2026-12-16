import { expect, test } from "@playwright/test";

test("home page states the positioning and three divisions", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("tomorrow");
  await page.getByRole("link", { name: "AI Data Infrastructure" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("data foundation");
});

test("lead form rejects a short message", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Riley Chen");
  await page.getByLabel("Business email").fill("riley@example.com");
  await page.getByLabel("Company name").fill("Northwind Labs");
  await page.getByLabel("Industry").selectOption("software");
  await page.getByLabel("Project description").fill("too short");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByText(/at least 20/i)).toBeVisible();
});
