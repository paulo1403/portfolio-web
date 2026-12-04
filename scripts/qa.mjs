import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const PORT = Number(process.env.QA_PORT ?? 4180);
const BASE = `http://127.0.0.1:${PORT}`;
const CHROME = process.env.CHROME_PATH ?? "/usr/bin/chromium";

const results = [];

function check(name, ok, detail = "") {
  results.push({ name, ok });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`);
}

async function waitFor(url) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch (error) {
      // Server not up yet.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Server did not start at ${url}`);
}

const server = spawn("bun", ["server.ts"], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(PORT) },
  stdio: "ignore",
});

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
});

try {
  await waitFor(`${BASE}/en/`);

  const redirect = await fetch(`${BASE}/`, { redirect: "manual" });
  check("root redirects", redirect.status === 302, String(redirect.status));

  for (const [header, expected] of [
    ["en-US,en;q=0.9,es;q=0.8", "/en/"],
    ["es-PE,es;q=0.9,en;q=0.8", "/es/"],
    ["es;q=0,en;q=0.9", "/en/"],
  ]) {
    const response = await fetch(`${BASE}/`, {
      headers: { "accept-language": header },
      redirect: "manual",
    });
    check(
      `language negotiation ${header}`,
      response.headers.get("location") === expected,
      response.headers.get("location") ?? "",
    );
  }

  const htmlResponse = await fetch(`${BASE}/en/`);
  check(
    "html no-cache",
    htmlResponse.headers.get("cache-control") === "no-cache",
    htmlResponse.headers.get("cache-control") ?? "",
  );
  const html = await htmlResponse.text();
  const assetPath = html.match(/\/assets\/[^"']+\.js/)?.[0];
  if (assetPath) {
    const assetResponse = await fetch(`${BASE}${assetPath}`);
    check(
      "hashed asset immutable",
      assetResponse.headers.get("cache-control")?.includes("immutable") ??
        false,
      assetResponse.headers.get("cache-control") ?? "",
    );
  } else {
    check("hashed asset immutable", false, "no js asset found");
  }
  const cvResponse = await fetch(`${BASE}/cv-en.pdf`);
  check(
    "pdf no-cache",
    cvResponse.headers.get("cache-control") === "no-cache",
    cvResponse.headers.get("cache-control") ?? "",
  );

  const noSlash = await fetch(`${BASE}/en`, { redirect: "manual" });
  check(
    "en without slash redirects",
    noSlash.status === 301,
    String(noSlash.status),
  );
  const indexHtml = await fetch(`${BASE}/index.html`, { redirect: "manual" });
  check(
    "index.html redirects",
    indexHtml.status === 301,
    String(indexHtml.status),
  );

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  const consoleErrors = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  for (const lang of ["en", "es"]) {
    await page.goto(`${BASE}/${lang}/`, { waitUntil: "networkidle" });
    const h1 = await page.locator("h1").innerText();
    check(`${lang} h1`, h1.includes("Paulo Llanos"), h1);

    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      check(
        `${lang} no horizontal overflow at ${width}`,
        overflow <= 1,
        String(overflow),
      );
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/en/`, { waitUntil: "networkidle" });
  await page.locator(".icon-button").first().click();
  check(
    "theme switches to dark",
    await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    ),
  );
  await page.reload({ waitUntil: "networkidle" });
  check(
    "theme persists",
    await page.evaluate(() =>
      document.documentElement.classList.contains("dark"),
    ),
  );
  await page.locator(".icon-button").first().click();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle" });
  await page.locator(".nav-menu").click();
  check("mobile menu opens", await page.locator("#mobile-menu").isVisible());
  await page.keyboard.press("Escape");
  check(
    "mobile menu closes with Escape",
    (await page.locator("#mobile-menu").count()) === 0,
  );
  check(
    "focus returns to menu button",
    await page.evaluate(() =>
      document.activeElement?.classList.contains("nav-menu"),
    ),
  );

  await page.locator(".nav-menu").click();
  await page.evaluate(() => document.activeElement?.blur());
  await page.keyboard.press("Tab");
  check(
    "focus trap from body",
    await page.evaluate(() =>
      document.querySelector("#mobile-menu")?.contains(document.activeElement),
    ),
  );
  await page.keyboard.press("Escape");

  const missingAnchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((anchor) => anchor.getAttribute("href"))
      .filter(
        (href) => href && href.length > 1 && !document.querySelector(href),
      ),
  );
  check(
    "anchors resolve",
    missingAnchors.length === 0,
    missingAnchors.join(", "),
  );

  const anchorTargets = await page.evaluate(() =>
    ["work", "systems", "experience", "about", "contact"].filter(
      (id) => !document.getElementById(id),
    ),
  );
  check(
    "section ids exist",
    anchorTargets.length === 0,
    anchorTargets.join(", "),
  );

  check(
    "no console errors",
    consoleErrors.length === 0,
    consoleErrors.join(" | "),
  );

  const noJs = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 900 },
  });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(`${BASE}/en/`, { waitUntil: "load" });
  const noJsText = await noJsPage.locator("body").innerText();
  check(
    "content without JavaScript",
    noJsText.includes("Selected work") && noJsText.includes("Belcorp"),
  );
  check(
    "mailto without JavaScript",
    (await noJsPage.locator('a[href^="mailto:"]').count()) > 0,
  );
  await noJs.close();

  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto(`${BASE}/en/`, { waitUntil: "networkidle" });
  check(
    "system list visible at 768",
    await page.locator(".system-list").isVisible(),
  );
  check(
    "wide system map hidden at 768",
    !(await page.locator(".system-svg").isVisible()),
  );

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/en/`, { waitUntil: "networkidle" });
  await page.locator("#systems").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const drawn = await page
    .locator(".map-path-1")
    .evaluate((element) => getComputedStyle(element).strokeDashoffset);
  check("system map draws on scroll", Number.parseFloat(drawn) === 0, drawn);

  await page.screenshot({
    path: "/tmp/opencode/portfolio-qa-en.png",
    fullPage: true,
  });

  const reduced = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
  });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(`${BASE}/en/`, { waitUntil: "networkidle" });
  await reducedPage.locator("#systems").scrollIntoViewIfNeeded();
  const reducedOffset = await reducedPage
    .locator(".map-path-1")
    .evaluate((element) => getComputedStyle(element).strokeDashoffset);
  check(
    "reduced motion shows the full map",
    Number.parseFloat(reducedOffset) === 0,
    reducedOffset,
  );
  await reduced.close();

  await context.close();
} finally {
  await browser.close();
  server.kill();
}

const failed = results.filter((result) => !result.ok);
console.log(
  `\n${results.length - failed.length}/${results.length} checks passed`,
);
process.exit(failed.length > 0 ? 1 : 0);
