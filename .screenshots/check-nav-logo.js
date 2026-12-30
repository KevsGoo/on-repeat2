const puppeteer = require("puppeteer-core");

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = "http://localhost:3000";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function prepare(page) {
  await page.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem("or_newsletter_dismissed", "1");
    } catch {}
  });
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({
    content:
      '[aria-label="Notificaciones de On Repeat"] { display: none !important; } ' +
      'nextjs-portal { display: none !important; }',
  });
  await sleep(4500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.move(1, 1);
  await sleep(500);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
    protocolTimeout: 120000,
  });

  for (const [width, height, name] of [
    [1440, 900, "1440"],
    [1280, 900, "1280"],
    [1024, 900, "1024"],
    [768, 900, "768"],
    [390, 844, "390"],
  ]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 1 });
    await prepare(page);

    const data = await page.evaluate(() => {
      const logo = document.querySelector('header a[aria-label="On Repeat — inicio"]');
      const image = logo?.querySelector("img");
      const nav = document.querySelector('header nav[aria-label="Navegación principal"]');
      const hamburger = document.querySelector('header button[aria-controls="brand-mobile-menu"]');
      const cta = [...document.querySelectorAll("header a")].find(
        (a) => (a.textContent || "").trim() === "Hablemos"
      );
      const rect = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
      };
      const overlaps = (a, b) =>
        !!a && !!b && a.x < b.right && a.right > b.x && a.y < b.bottom && a.bottom > b.y;
      const logoRect = rect(logo);
      const navRect = rect(nav);
      const hamburgerRect = rect(hamburger);
      const ctaRect = rect(cta);
      return {
        logoRect,
        navRect,
        hamburgerRect,
        ctaRect,
        imageLoaded: !!image && image.complete && image.naturalWidth > 0,
        imageNatural: image ? `${image.naturalWidth}x${image.naturalHeight}` : null,
        logoHamburgerOverlap: overlaps(logoRect, hamburgerRect),
        logoNavOverlap: overlaps(logoRect, navRect),
        navCtaOverlap: overlaps(navRect, ctaRect),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        navDisplay: nav ? getComputedStyle(nav).display : null,
        hamburgerDisplay: hamburger ? getComputedStyle(hamburger).display : null,
      };
    });

    console.log(name, JSON.stringify(data));
    await page.screenshot({ path: `.screenshots/nav-logo-${name}.png` });

    if (name === "390") {
      await page.click('header button[aria-controls="brand-mobile-menu"]');
      await sleep(700);
      await page.screenshot({ path: ".screenshots/nav-logo-390-menu.png" });
    }

    await page.close();
  }

  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
