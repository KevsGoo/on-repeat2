const puppeteer = require("puppeteer-core");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://localhost:3000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
    protocolTimeout: 120000,
  });

  const page = await browser.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));

  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("or_newsletter_dismissed", "1");
    } catch {}
  });
  await page.goto(`${BASE}/pricing`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.addStyleTag({
    content:
      '[aria-label="Notificaciones de On Repeat"] { display: none !important; }',
  });
  await sleep(5000);

  const clicked = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll("button")];
    const btn = buttons.find((b) =>
      (b.textContent || "").toLowerCase().includes("contáctanos")
    );
    if (!btn) return false;
    btn.click();
    return true;
  });
  await sleep(900);

  const info = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    const labels = [...document.querySelectorAll("label")]
      .map((l) => l.textContent?.trim())
      .filter(Boolean);
    const inputs = [...document.querySelectorAll("input, textarea, select")].map(
      (i) => ({
        tag: i.tagName,
        type: i.getAttribute("type"),
        name: i.getAttribute("name"),
        placeholder: i.getAttribute("placeholder"),
      })
    );
    const links = [...document.querySelectorAll("a")]
      .map((a) => a.getAttribute("href"))
      .filter(Boolean);
    return {
      dialog: !!dialog,
      dialogText: dialog
        ? dialog.textContent?.replace(/\s+/g, " ").trim().slice(0, 320)
        : null,
      labels,
      inputs,
      channels: {
        mailto: links.filter((h) => h.startsWith("mailto:")).length,
        instagram: links.filter((h) => h.includes("instagram.com")).length,
        tiktok: links.filter((h) => h.includes("tiktok.com")).length,
        twitter: links.filter((h) => h.includes("twitter.com")).length,
        spotify: links.filter((h) => h.includes("spotify.com")).length,
      },
    };
  });

  console.log("clicked", clicked);
  console.log(JSON.stringify(info, null, 2));
  console.log("errors", errors.length, errors.slice(0, 3));
  await page.screenshot({ path: ".screenshots/prod-contact-1440.png" });
  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
