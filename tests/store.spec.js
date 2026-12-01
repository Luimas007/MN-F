import { test, expect } from "@playwright/test";
for (const concept of ["studio", "fieldbook", "workbench"]) {
  test(concept + " home and navigation", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/#/" + concept);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(concept + "-home.png");
    if (concept === "studio") {
      const trigger = page.getByRole("button", { name: "Inspect bracket" });
      await trigger.click();
      const dialog = page.getByRole("dialog", { name: "Twin Bracket System" });
      await expect(dialog).toBeVisible();
      await dialog.getByRole("button", { name: "Next view" }).click();
      await expect(dialog.locator("figcaption")).toHaveText("Mesh base");
      await dialog.getByRole("button", { name: "Previous view" }).click();
      await expect(dialog.locator("figcaption")).toHaveText("Tie wings");
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();
      await trigger.click();
      await page.getByRole("link", { name: "Product details" }).click();
      await expect(
        page.getByRole("heading", { name: "Technical specifications" }),
      ).toBeVisible();
      await page.goBack();
    }
    await page.locator(".familycard").first().click();
    await expect(page.getByLabel("Product category")).toHaveValue("brackets");
    await page
      .getByLabel("Design concept")
      .selectOption(concept === "studio" ? "fieldbook" : "studio");
    await expect(page.getByLabel("Product category")).toHaveValue("brackets");
    expect(errors).toEqual([]);
  });
  test(concept + " catalogue to order", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    async function responsive() {
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
    await page.goto("/#/" + concept);
    await page
      .getByRole(concept === "studio" ? "button" : "link", {
        name: "Search catalogue",
        exact: true,
      })
      .click();
    const cards = page.locator(".productcard");
    await page.getByLabel("Search products").fill("unmatchedxyz");
    await expect(page.getByText("No matching products")).toBeVisible();
    await page.getByRole("button", { name: "Reset search" }).click();
    await page.getByLabel("Sort by").selectOption("low");
    await expect(cards.first()).toContainText("Elastic Ligatures");
    await page.getByLabel("Sort by").selectOption("high");
    await expect(cards.first()).toContainText("Ceramic Brackets");
    await page.getByLabel("Product category").selectOption("brackets");
    await page
      .getByRole("combobox", { name: "Specification", exact: true })
      .selectOption("MBT");
    await expect(cards).toHaveCount(1);
    await responsive();
    await page
      .getByRole("link", { name: "Twin Bracket System", exact: true })
      .last()
      .click();
    await page.getByRole("button", { name: "Mesh base detail" }).click();
    await expect(
      page.getByRole("heading", { name: "Technical specifications" }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Increase Twin Bracket System quantity" })
      .click();
    await page
      .getByRole("button", { name: "Add to cart", exact: true })
      .click();
    await page.locator(".productcard button").first().click();
    await responsive();
    await page.getByRole("link", { name: "Cart, 3 items" }).click();
    await page
      .getByRole("button", { name: /Remove Roth Twin Brackets/ })
      .click();
    await page
      .getByRole("button", { name: "Decrease Twin Bracket System quantity" })
      .click();
    await expect(page.locator(".total")).toContainText("$47.00");
    await page.reload();
    await expect(page.locator(".total")).toContainText("$47.00");
    await responsive();
    await page.getByRole("link", { name: "Continue to checkout" }).click();
    await page.getByLabel("Full name").fill("");
    await page.getByRole("button", { name: "Place demo order" }).click();
    await expect(page.getByLabel("Full name")).toBeFocused();
    await page.getByLabel("Full name").fill("Demo Doctor");
    await page.getByLabel("Delivery method").selectOption("12");
    await responsive();
    await page.getByRole("button", { name: "Place demo order" }).click();
    await expect(page.getByText("Demo order placed")).toBeVisible();
    await expect(page.locator(".total")).toContainText("$54.00");
    await expect(page.locator(".tracking li.done")).toHaveCount(1);
    await responsive();
    await page.getByRole("link", { name: "All orders", exact: true }).click();
    await expect(page.locator(".orderlist a")).toHaveCount(2);
    await page.locator(".orderlist a").last().click();
    await expect(page.locator(".tracking li.done")).toHaveCount(4);
    await page.getByRole("link", { name: "Cart, 0 items" }).click();
    await expect(page.getByText("Your cart is empty")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("studio header search, navigation and contact", async ({ page }) => {
  await page.goto("/#/studio");
  const nav = page.getByRole("navigation", { name: "Product navigation" });
  const menu = page.getByRole("button", { name: "Open navigation" });
  const mobile = await menu.isVisible();
  if (mobile) {
    await menu.click();
    await expect(nav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await menu.click();
  }
  await nav.getByRole("link", { name: "Archwires", exact: true }).click();
  await expect(page.getByLabel("Product category")).toHaveValue("archwires");
  if (mobile) await menu.click();
  await nav.getByRole("link", { name: "Contact us" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contact us.",
  );
  await expect(
    page.getByRole("link", { name: "mndentech@yahoo.com" }),
  ).toHaveAttribute("href", "mailto:mndentech@yahoo.com");
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(2);
  const search = page.getByRole("searchbox", { name: "Search the catalogue" });
  if (await search.isVisible()) {
    await search.fill("NiTi");
    await search.press("Enter");
    await expect(page.getByLabel("Search products")).toHaveValue("NiTi");
    await expect(page.locator(".productcard")).toHaveCount(1);
  } else {
    await page
      .getByRole("button", { name: "Search catalogue", exact: true })
      .click();
    await expect(page.getByLabel("Search products")).toBeFocused();
  }
});
