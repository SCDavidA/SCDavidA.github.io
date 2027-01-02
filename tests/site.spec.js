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
    expect(validFieldTypes.has(field.type), "Unsupported Pages CMS field type: " + field.type).toBe(true);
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
  const expectedFiles = [
    "post-001.json", "post-002.json", "post-003.json",
    "post-004.json", "post-005.json", "post-006.json"
  ];

  expect(manifest.posts).toEqual(expectedFiles);
  expect(new Set(manifest.posts).size).toBe(6);
  expect(site.defaultLanguage).toBe("en");
  expect(site.supportedLanguages).toEqual(expect.arrayContaining(["en", "zh"]));

  const entries = manifest.posts.map((filename) => {
    expect(filename).toMatch(/^[a-zA-Z0-9_-]+\.json$/);
    const file = join("content/posts", filename);
    expect(existsSync(file), "Missing journal entry: " + file).toBe(true);
    return readJson(file);
  });

  const ids = entries.map((post) => post.id);
  expect(ids.every(Number.isInteger)).toBe(true);
  expect(new Set(ids).size).toBe(6);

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

test("home page shows the hero and separate page entrances", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/MyNotes.*Home/);
  await expect(page.locator(".hero h1")).toContainText("Words are little");
  await expect(page.locator(".home-link-card")).toHaveCount(2);
  await expect(page.locator(".home-link-card[href='journal.html']")).toBeVisible();
  await expect(page.locator(".home-link-card[href='contact.html']")).toBeVisible();
  await expect(page.locator("#postGrid")).toHaveCount(0);
});

test("journal page loads all six JSON articles independently", async ({ page }) => {
  const indexResponse = page.waitForResponse("**/content/posts-index.json");
  await page.goto("/journal.html");
  const response = await indexResponse;
  expect(response.ok()).toBe(true);
  await expect(page).toHaveTitle(/MyNotes.*Journal/);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
  await expect(page.locator("#postGrid .post-card h3").first()).toContainText("schwa");
  await expect(page.locator(".filter")).toHaveCount(4);
});

test("contact page exposes only the approved email contact", async ({ page }) => {
  await page.goto("/contact.html");
  await expect(page).toHaveTitle(/MyNotes.*Contact/);
  const email = page.locator("a[href^='mailto:']");
  await expect(email).toContainText("david040811@163.com");
  await expect(email).toHaveAttribute("href", "mailto:david040811@163.com");
  await expect(page.locator("a[href^='mailto:']")).toHaveCount(1);
  const resume = page.locator("a.resume-card");
  await expect(resume).toHaveAttribute("href", "assets/Resume_Email.pdf.pdf");
  await expect(resume).toHaveAttribute("target", "_blank");
});

test("shared navigation changes pages and the logo returns home", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".nav-link.is-active")).toHaveAttribute("href", "index.html");
  await expect(page.locator(".nav-link.is-active")).toHaveAttribute("aria-current", "page");

  await page.locator("nav a[href='journal.html']").click();
  await expect(page).toHaveURL(/\/journal\.html$/);
  await expect(page.locator(".nav-link.is-active")).toHaveAttribute("href", "journal.html");

  await page.locator("nav a[href='contact.html']").click();
  await expect(page).toHaveURL(/\/contact\.html$/);
  await expect(page.locator(".nav-link.is-active")).toHaveAttribute("href", "contact.html");

  await page.locator(".wordmark").first().click();
  await expect(page).toHaveURL(/\/index\.html$/);
  await expect(page.locator(".nav-link.is-active")).toHaveAttribute("href", "index.html");
});

test("all three pages initialise and switch bilingual navigation labels", async ({ page }) => {
  const pages = ["/", "/journal.html", "/contact.html"];
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("nav a[href='index.html']")).toHaveText("Home");
    await expect(page.locator("nav a[href='journal.html']")).toHaveText("Journal");
    await expect(page.locator("nav a[href='contact.html']")).toHaveText("Contact");

    await page.locator("#langSwitch").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page.locator("nav a[href='index.html']")).toHaveText("首页");
    await expect(page.locator("nav a[href='journal.html']")).toHaveText("日志");
    await expect(page.locator("nav a[href='contact.html']")).toHaveText("联络方式");

    await page.locator("#langSwitch").click();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("nav a[href='contact.html']")).toHaveText("Contact");
  }
});

test("each category filter returns the expected journal entries", async ({ page }) => {
  await page.goto("/journal.html");
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
  for (const category of ["linguistics", "learning", "culture"]) {
    await page.locator(".filter[data-filter='" + category + "']").click();
    await expect(page.locator("#postGrid .post-card")).toHaveCount(2);
  }
  await page.locator(".filter[data-filter='all']").click();
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("an article card opens a bilingual reading dialog", async ({ page }) => {
  await page.goto("/journal.html");
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
  await page.locator("#postGrid .post-card").first().click();
  const dialog = page.locator("#postDialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("#dialogTitle")).toContainText("schwa");
  await expect(dialog.locator("#dialogBody p")).toHaveCount(2);
  await page.locator("#dialogClose").click();
  await expect(dialog).not.toBeVisible();
});

test("failed JSON index request keeps the six embedded fallback articles", async ({ page }) => {
  const warnings = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().includes("Using embedded journal fallback")) {
      warnings.push(message.text());
    }
  });
  await page.route("**/content/posts-index.json", (route) =>
    route.fulfill({ status: 503, body: "Preview test: simulated index outage" })
  );
  await page.goto("/journal.html");
  await expect.poll(() => warnings.length).toBe(1);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("failed individual article request keeps the six embedded fallback articles", async ({ page }) => {
  const warnings = [];
  page.on("console", (message) => {
    if (message.type() === "warning" && message.text().includes("Using embedded journal fallback")) {
      warnings.push(message.text());
    }
  });
  await page.route("**/content/posts/post-003.json", (route) =>
    route.fulfill({ status: 404, body: "Preview test: simulated missing article" })
  );
  await page.goto("/journal.html");
  await expect.poll(() => warnings.length).toBe(1);
  await expect(page.locator("#postGrid .post-card")).toHaveCount(6);
});

test("home, journal, and contact layouts have no horizontal overflow", async ({ page }) => {
  mkdirSync("artifacts", { recursive: true });
  const pages = [
    { name: "home", path: "/" },
    { name: "journal", path: "/journal.html" },
    { name: "contact", path: "/contact.html" }
  ];
  const viewports = [
    { name: "desktop", width: 1440, height: 1000 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "phone", width: 375, height: 812 },
    { name: "small-phone", width: 320, height: 740 }
  ];

  for (const pageCase of pages) {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(pageCase.path);
      await expect(page.locator(".topbar nav")).toBeVisible();
      await expect(page.locator(".nav-link[aria-current='page']")).toHaveCount(1);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      expect(
        dimensions.content,
        "Horizontal overflow on " + pageCase.name + " at " + viewport.name + ": " + JSON.stringify(dimensions)
      ).toBeLessThanOrEqual(dimensions.viewport + 1);

      if (viewport.name === "desktop" || viewport.name === "phone") {
        await page.screenshot({
          path: "artifacts/" + pageCase.name + "-" + viewport.name + ".png",
          fullPage: true
        });
      }
    }
  }
});
