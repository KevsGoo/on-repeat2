const puppeteer = require("puppeteer-core");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://localhost:3000";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function closePrompt(page) {
  try {
    const btn = await page.$('button[aria-label="Cerrar notificaciones"]');
    if (btn) await btn.click();
  } catch {}
}

async function closeNewsletter(page) {
  try {
    const btn = await page.$('button[aria-label="Cerrar"]');
    if (btn) await btn.click();
  } catch {}
}

async function capture(browser, path, out, opts = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.setViewport({
    width: opts.width || 1440,
    height: opts.height || 1000,
    deviceScaleFactor: 1,
  });
  await page.goto(`${BASE}${path}`, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
  await sleep(opts.wait || 9000);
  await closePrompt(page);

  if (opts.section) {
    await page.evaluate((id) => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ block: "start" });
    }, opts.section);
    await sleep(1200);
    await closeNewsletter(page);
    await closePrompt(page);
    await sleep(400);
  }

  await page.screenshot({ path: out, fullPage: !!opts.fullPage });
  console.log(`SHOT ${out} errors=${errors.length}`);
  if (errors.length) console.log(errors.slice(0, 5).join("\n"));
  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
    protocolTimeout: 120000,
  });

  const only = process.argv[2] || "all";
  const desktopSections = [
    ["intro", "intro-headline"],
    ["highlights", "highlights"],
    ["magazines", "magazines"],
    ["playlist", "playlist"],
    ["do-more", "do-more-heading"],
    ["experience", "experience"],
    ["collaborate", "collaborate"],
    ["social", "social-media"],
  ];

  if (only === "all" || only === "home") {
    for (const [name, section] of desktopSections) {
      await capture(browser, "/", `.screenshots/sec-${name}.png`, {
        section,
        wait: 9000,
      });
    }
  }

  if (only === "all" || only === "pages") {
    const pages = [
      ["videos", "/videos"],
      ["magazines-page", "/magazines"],
      ["cover-page", "/cover"],
      ["social-page", "/social-media"],
      ["pricing", "/pricing"],
      ["mapa", "/mapa"],
      ["privacy", "/privacy-policy"],
      ["terms", "/terms"],
      ["checkout", "/checkout?package=starter"],
    ];
    for (const [name, path] of pages) {
      await capture(browser, path, `.screenshots/page-${name}.png`, {
        wait: 8000,
      });
    }
  }

  if (only === "all" || only === "retest") {
    await capture(browser, "/magazines", `.screenshots/page-magazines-page.png`, {
      wait: 8000,
    });
    await capture(browser, "/cover", `.screenshots/page-cover-page.png`, {
      wait: 8000,
    });
    await capture(browser, "/social-media", `.screenshots/page-social-page.png`, {
      wait: 8000,
    });
    await capture(browser, "/mapa", `.screenshots/page-mapa.png`, { wait: 8000 });
    await capture(browser, "/videos", `.screenshots/page-videos-archive.png`, {
      section: "archivo",
      wait: 8000,
    });
    await capture(
      browser,
      "/magazines/jay-wheeler-mundo-rueditas-live",
      `.screenshots/page-magazine-detail.png`,
      { wait: 8000 }
    );
    await capture(browser, "/checkout?package=starter", `.screenshots/page-checkout.png`, {
      wait: 8000,
    });
  }

  if (only === "all" || only === "mobile") {
    const mobilePages = [
      ["home", "/"],
      ["videos", "/videos"],
      ["magazines", "/magazines"],
      ["cover", "/cover"],
      ["social", "/social-media"],
      ["pricing", "/pricing"],
      ["mapa", "/mapa"],
      ["privacy", "/privacy-policy"],
      ["terms", "/terms"],
      ["checkout", "/checkout?package=starter"],
      ["magazine-detail", "/magazines/jay-wheeler-mundo-rueditas-live"],
    ];
    for (const [name, path] of mobilePages) {
      await capture(browser, path, `.screenshots/mobile-${name}.png`, {
        width: 390,
        height: 844,
        wait: 8000,
      });
    }
  }

  if (only === "all" || only === "tablet") {
    const tabletPages = [
      ["home", "/"],
      ["videos", "/videos"],
      ["magazines", "/magazines"],
      ["cover", "/cover"],
      ["social", "/social-media"],
      ["pricing", "/pricing"],
      ["mapa", "/mapa"],
    ];
    for (const [name, path] of tabletPages) {
      await capture(browser, path, `.screenshots/tablet-${name}.png`, {
        width: 768,
        height: 1024,
        wait: 8000,
      });
    }
  }

  if (only === "all" || only === "final") {
    await capture(browser, "/", `.screenshots/final-home.png`, { wait: 8000 });
    await capture(browser, "/pricing", `.screenshots/final-pricing-tablet.png`, {
      width: 768,
      height: 1024,
      wait: 7000,
    });
    await capture(browser, "/checkout?package=starter", `.screenshots/final-checkout.png`, {
      wait: 8000,
    });
    await capture(browser, "/privacy-policy", `.screenshots/final-privacy-mobile.png`, {
      width: 390,
      height: 844,
      wait: 7000,
    });
    await capture(browser, "/terms", `.screenshots/final-terms-mobile.png`, {
      width: 390,
      height: 844,
      wait: 7000,
    });
  }

  await browser.close();
  console.log("DONE");
})().catch((err) => {
  console.error("CAPTURE_ERROR", err);
  process.exit(1);
});
