import { test, expect } from "@playwright/test";

const wording = (n: number) => (n === 0 ? "All done, nice work" : n === 1 ? "Only 1 task left" : `${n} tasks left`);

test("remaining count", async ({ page }) => {
  await page.goto("/");
  const remaining = page.locator("#remaining");
  await expect(remaining).toHaveText(/^(All done, nice work|Only 1 task left|\d+ tasks left)$/);
  const before = await page.locator("#tasks input:not(:checked)").count();
  await expect(remaining).toHaveText(wording(before));

  await test.step("Under the heading, the page shows the count", async () => {
    await expect(remaining).toHaveText(wording(before));
    await expect(page.locator("h1 + #remaining")).toBeVisible();
  });

  await test.step("The text updates after adding a task", async () => {
    await page.fill("#title", "Count me");
    await page.click("button[type=submit]");
    await expect(remaining).toHaveText(wording(before + 1));
    await test.info().attach("after adding", { body: await page.screenshot(), contentType: "image/png" });
  });

  const box = page.locator("#tasks li", { hasText: "Count me" }).locator("input");

  await test.step("The text updates after ticking a task", async () => {
    await box.check();
    await expect(remaining).toHaveText(wording(before));
  });

  await test.step("The text updates after unticking a task", async () => {
    await box.uncheck();
    await expect(remaining).toHaveText(wording(before + 1));
  });
});
