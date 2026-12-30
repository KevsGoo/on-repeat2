const puppeteer = require("puppeteer-core");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://localhost:3000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function closePrompts(page) {
  for (const selector of [
    'button[aria-label="Cerrar notificaciones"]',
    'button[aria-label="Cerrar"]',
  ]) {
    try {
      const el = await page.$(selector);
      if (el) await el.click();
    } catch {}
  }
}

async function shot(browser, opts) {
  const {
    path,
    out,
    width = 1440,
    height = 1000,
    scrollTo = null,
    bottom = false,
    wait = 8000,
  } = opts;

  const page = await browser.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));

  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("or_newsletter_dismissed", "1");
    } catch {}
  });
  await page.goto(`${BASE}${path}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await page.addStyleTag({
    content:
      '[aria-label="Notificaciones de On Repeat"] { display: none !important; }',
  });
  await sleep(wait);
  await closePrompts(page);

  if (scrollTo) {
    await page.evaluate((target) => {
      const numeric = Number(target);
      if (!Number.isNaN(numeric) && String(numeric) === target) {
        window.scrollTo(0, numeric);
        return;
      }
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ block: "start" });
    }, scrollTo);
    await sleep(2500);
    await closePrompts(page);
  }

  if (bottom) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sleep(2500);
    await closePrompts(page);
  }

  await page.screenshot({ path: out });
  console.log(`SHOT ${out} errors=${errors.length}`);
  if (errors.length) console.log(errors.slice(0, 3).join("\n"));
  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
    protocolTimeout: 120000,
  });

  await shot(browser, {
    path: "/",
    out: ".screenshots/prod-home-1440.png",
    height: 1200,
    scrollTo: "#collaborate",
  });
  await shot(browser, {
    path: "/",
    out: ".screenshots/prod-home-768.png",
    width: 768,
    height: 1400,
    scrollTo: "#collaborate",
  });
  await shot(browser, {
    path: "/",
    out: ".screenshots/prod-home-390.png",
    width: 390,
    height: 1600,
    scrollTo: "#collaborate",
  });

  await shot(browser, {
    path: "/",
    out: ".screenshots/prod-footer-1440.png",
    bottom: true,
  });
  await shot(browser, {
    path: "/",
    out: ".screenshots/prod-footer-390.png",
    width: 390,
    height: 1000,
    bottom: true,
  });

  for (const [name, width, height] of [
    ["1440", 1440, 1200],
    ["768", 768, 1400],
    ["390", 390, 1600],
  ]) {
    await shot(browser, {
      path: "/pricing",
      out: `.screenshots/prod-pricing-top-${name}.png`,
      width,
      height,
    });
    await shot(browser, {
      path: "/pricing",
      out: `.screenshots/prod-pricing-main-${name}.png`,
      width,
      height,
      scrollTo: "700",
    });
    await shot(browser, {
      path: "/pricing",
      out: `.screenshots/prod-pricing-bottom-${name}.png`,
      width,
      height,
      bottom: true,
    });
  }

  await shot(browser, {
    path: "/checkout?package=starter",
    out: ".screenshots/prod-checkout-1440.png",
  });
  await shot(browser, {
    path: "/checkout?package=starter",
    out: ".screenshots/prod-checkout-390.png",
    width: 390,
    height: 1000,
  });

  await shot(browser, {
    path: "/admin",
    out: ".screenshots/prod-admin-1440.png",
  });
  await shot(browser, {
    path: "/admin",
    out: ".screenshots/prod-admin-390.png",
    width: 390,
    height: 1000,
  });

  await browser.close();
  console.log("DONE");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
