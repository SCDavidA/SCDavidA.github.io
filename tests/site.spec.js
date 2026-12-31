import { test, expect } from "@playwright/test";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";

const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

const validFieldTypes = new Set([
  "boolean", "code", "date", "file", "image", "number", "reference",
  "rich-text", "select", "string", "text", "color", "uuid", "object", "block"
]);

function validatePagesCmsFields(fields) {
  for (const field of fields ?? []) {
    expect(validFieldTypes.has(field.type), `Unsupported Pages CMS field type: ${field.type}`).toBe(true);
    expect(field).not.toHaveProperty("field");
    if (field.list !== undefined) {
      expect(typeof field.list === "boolean" || (field.list && typeof field.list === "object")).toBe(true);
    }
    if (field.type === "object") validatePagesCmsFields(field.fields);
  }
}

test("content files and CMS schema are structurally consistent", () => {
  const manifest = readJson("content/posts-index.json");
  const site = readJson("content/site.json");
  const cms = parseYaml(readFileSync(".pages.yml", "utf8"));

  expect(Array.isArray(manifest.posts)).toBe(true);
  expect(manifest.posts.length).toBeGreaterThan(0);
  expect(new Set(manifest.posts).size).toBe(manifest.posts.length);
  expect(site.defaultLanguage).toMatch(/^(en|zh)$/);
  expect(site.supportedLanguages).toEqual(expect.arrayContaining(["en", "zh"]));

  const entries = manifest.posts.map((filename) => {
    expect(filename).toMatch(/^[a-zA-Z0-9_-]+\.json$/);
    const file = join("content/posts", filename);
    expect(existsSync(file)).toBe(true);
    return readJson(file);
  });

  const ids = entries.map((post) => post.id);
  expect(ids.every(Number.isInteger)).toBe(true);
  expect(new Set(ids).size).toBe(ids.length);

  for (const post of entries) {
    expect(["linguistics", "learning", "culture"]).toContain(post.cat);
    for (const lang of ["en", "zh"]) {
      expect(post.title[lang]).toBeTruthy();
      expect(post.desc[lang]).toBeTruthy();
      expect(Array.isArray(post.body[lang])).toBe(true);
      expect(post.body[lang].length).toBeGreaterThan(0);
    }
  }

  expect(Array.isArray(cms.content)).toBe(true);
  expect(cms.settings).toMatchObject({ content: { merge: true } });
  for (const entry of cms.content) validatePagesCmsFields(entry.fields);
  expect(cms.media).toMatchObject({ input: "assets/uploads", output: "/assets/uploads" });
  expect(existsSync("assets/uploads")).toBe(true);
  const siteConfig = cms.content.find((item) => item.name === "site");
  const postIndex = cms.content.find((item) => item.name === "posts-index");
  const postsCollection = cms.content.find((item) => item.name === "posts");

  expect(siteConfig).toMatchObject({ type: "file", path: "content/site.json", format: "json" });
  expect(postIndex).toMatchObject({ type: "file", path: "content/posts-index.json", format: "json" });
  expect(postsCollection).toMatchObject({ type: "collection", path: "content/posts", format: "json" });
  expect(postsCollection.filename).toBe("{primary}.json");
  expect(postsCollection.fields.find((field) => field.name === "coverImage")).toMatchObject({ type: "image" });
  expect(postIndex.fields.find((field) => field.name === "posts")).toMatchObject({ type: "string", list: true });
  const bodyField = postsCollection.fields.find((field) => field.name === "body");
  expect(bodyField.fields.find((field) => field.name === "en")).toMatchObject({ type: "text", list: true });
  expect(bodyField.fields.find((field) => field.name === "zh")).toMatchObject({ type: "text", list: true });
});

test("HTTP preview renders all six journal entries", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Lingua Notes/);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
  await expect(page.locator("#postGrid .post-card h3").first()).toContainText("schwa");
});

test("language switch changes article cards into Chinese", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
  await page.locator("#langSwitch").click();
  await expect(page.locator("#postGrid .post-card h3").first()).toContainText("不起眼元音");
  await expect(page.locator("#langSwitch")).toContainText("EN");
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
});

test("each category filter returns the expected entries", async ({ page }) => {
  await page.goto("/");
  for (const category of ["linguistics", "learning", "culture"]) {
    await page.locator(`.filter[data-filter="${category}"]`).click();
    await expect(page.locator("#postGrid .post-card")).toHaveCount(2);
  }
  await page.locator('.filter[data-filter="all"]').click();
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("article card opens a dialog with bilingual content", async ({ page }) => {
  await page.goto("/");
  await page.locator("#postGrid .post-card").first().click();
  const dialog = page.locator("#postDialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("#dialogTitle")).toContainText("schwa");
  await expect(dialog.locator("#dialogBody p")).toHaveCount(2);
  await page.locator("#dialogClose").click();
  await expect(dialog).not.toBeVisible();
});

test("failed JSON index request keeps the embedded fallback", async ({ page }) => {
  const warnings = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().includes("Using embedded journal fallback")) {
      warnings.push(message.text());
    }
  });
  await page.route("**/content/posts-index.json", (route) =>
    route.fulfill({ status: 503, body: "Preview test: simulated index outage" })
  );
  await page.goto("/");
  await expect.poll(() => warnings.length).toBe(1);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("failed individual article request keeps the embedded fallback", async ({ page }) => {
  const warnings = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().includes("Using embedded journal fallback")) {
      warnings.push(message.text());
    }
  });
  await page.route("**/content/posts/post-003.json", (route) =>
    route.fulfill({ status: 404, body: "Preview test: simulated missing article" })
  );
  await page.goto("/");
  await expect.poll(() => warnings.length).toBe(1);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("desktop, tablet, and phone layouts have no horizontal page overflow", async ({ page }) => {
  mkdirSync("artifacts", { recursive: true });
  const viewports = [
    { name: "desktop", width: 1440, height: 1000 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "phone", width: 375, height: 812 }
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/");
    await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(
      dimensions.content,
      `Horizontal overflow at ${viewport.name}: ${JSON.stringify(dimensions)}`
    ).toBeLessThanOrEqual(dimensions.viewport + 1);
    await page.screenshot({
      path: `artifacts/preview-${viewport.name}.png`,
      fullPage: true
    });
  }
});
