import fs from "node:fs";
import path from "node:path";
import puppeteer from "/Users/kevsgoo/on-repeat2/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js";

const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const base = "http://localhost:4173";
const outDir = "/Users/kevsgoo/on-repeat2/redesign-explorations/capturas";
fs.mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

const pages = [
  { file: "index.html", name: "hub" },
  { file: "propuesta-a/index.html", name: "a-home" },
  { file: "propuesta-b/index.html", name: "b-home" },
  { file: "propuesta-c/index.html", name: "c-home" },
  { file: "propuesta-a/videos.html", name: "a-videos" },
  { file: "propuesta-b/videos.html", name: "b-videos" },
  { file: "propuesta-c/videos.html", name: "c-videos" },
  { file: "propuesta-a/magazines.html", name: "a-magazines" },
  { file: "propuesta-b/magazines.html", name: "b-magazines" },
  { file: "propuesta-c/magazines.html", name: "c-magazines" },
  { file: "propuesta-a/produccion.html", name: "a-produccion" },
  { file: "propuesta-b/produccion.html", name: "b-produccion" },
  { file: "propuesta-c/produccion.html", name: "c-produccion" },
];

const report = [];

for (const item of pages) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${base}/${item.file}`, { waitUntil: "load", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1200));

  const metrics = await page.evaluate(() => {
    const broken = Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src"));
    return {
      title: document.title,
      h1: document.querySelector("h1")?.textContent?.trim().replace(/\s+/g, " ") || "(sin h1)",
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      broken,
      issues: document.querySelectorAll("#magazine-grid .issue").length,
      videos: document.querySelectorAll("#video-archive .archive-row").length,
      covers: document.querySelectorAll("#cover-grid .cover").length,
    };
  });

  if (item.name === "hub" || item.name.endsWith("-home")) {
    await page.screenshot({ path: path.join(outDir, `${item.name}.jpg`), type: "jpeg", quality: 82 });
  }
  if (item.name.endsWith("-home")) {
    await page.screenshot({
      path: path.join(outDir, `${item.name}-full.jpg`),
      type: "jpeg",
      quality: 70,
      fullPage: true,
    });
  }

  // Mobile pass
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await page.reload({ waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 700));
  const mobile = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));

  if (item.name.endsWith("-home") || item.name === "hub") {
    await page.screenshot({ path: path.join(outDir, `${item.name}-mobile.jpg`), type: "jpeg", quality: 82 });
  }

  report.push({ ...item, metrics, mobile, errors: errors.slice(0, 8) });
  await page.close();
}

// Interaction checks on one prototype of each direction
const interactions = [];
for (const id of ["a", "b", "c"]) {
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844 });
  await page.goto(`${base}/propuesta-${id}/magazines.html`, { waitUntil: "load" });
  await new Promise((r) => setTimeout(r, 900));

  await page.click("[data-nav-toggle]");
  const menuOpen = await page.evaluate(() => {
    const panel = document.querySelector("[data-nav-panel]");
    const toggle = document.querySelector("[data-nav-toggle]");
    return {
      visible: panel ? getComputedStyle(panel).display !== "none" && panel.getBoundingClientRect().height > 100 : false,
      expanded: toggle?.getAttribute("aria-expanded"),
      overflow: document.body.style.overflow,
    };
  });
  await page.keyboard.press("Escape");
  const menuClosed = await page.evaluate(() => {
    const toggle = document.querySelector("[data-nav-toggle]");
    return { expanded: toggle?.getAttribute("aria-expanded"), overflow: document.body.style.overflow };
  });

  await page.click("#magazine-grid .issue");
  await new Promise((r) => setTimeout(r, 400));
  const modal = await page.evaluate(() => {
    const el = document.getElementById("edition-modal");
    return {
      open: el?.classList.contains("is-open") || false,
      title: el?.querySelector("[data-edition-title]")?.textContent,
      focused: document.activeElement?.getAttribute("data-edition-close") !== null,
      overflow: document.body.style.overflow,
    };
  });
  await page.keyboard.press("Escape");
  await new Promise((r) => setTimeout(r, 300));
  const modalClosed = await page.evaluate(() => {
    const el = document.getElementById("edition-modal");
    return { open: el?.classList.contains("is-open") || false, overflow: document.body.style.overflow };
  });

  interactions.push({ id, menuOpen, menuClosed, modal, modalClosed });
  await page.close();
}

fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify({ report, interactions }, null, 2));
console.log(JSON.stringify({ report, interactions }, null, 2));
await browser.close();
