import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.dirname(new URL(import.meta.url).pathname);
const imgDir = path.join(root, "assets", "img");
fs.mkdirSync(imgDir, { recursive: true });

const magazines = JSON.parse(fs.readFileSync(path.join(root, "data/magazines.json"), "utf8"));
const covers = JSON.parse(fs.readFileSync(path.join(root, "data/cover_images.json"), "utf8"));

const heroSources = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/2-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/3-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/5-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/1-1772733934765.png",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/bd11e98b-8cfd-49aa-96cb-80cecdce3d03/4-1772733934766.png",
];

const toObjectUrl = (url) => {
  const u = new URL(url);
  u.pathname = u.pathname.replace("/render/image/public/", "/object/public/");
  u.search = "";
  return u.toString();
};

const jobs = [];

heroSources.forEach((src, i) => {
  jobs.push({ url: src, out: `hero-${String(i + 1).padStart(2, "0")}.jpg`, max: 1400 });
});

magazines.forEach((m, i) => {
  jobs.push({
    url: toObjectUrl(m.portada_url),
    out: `magazine-${String(i + 1).padStart(2, "0")}.jpg`,
    max: 900,
  });
});

covers.forEach((c, i) => {
  jobs.push({
    url: toObjectUrl(c.image_url),
    out: `cover-${String(i + 1).padStart(2, "0")}.jpg`,
    max: 1000,
  });
});

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  Referer: "http://localhost:3000/",
};

for (const job of jobs) {
  const dest = path.join(imgDir, job.out);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 50000) continue;
  try {
    const res = await fetch(job.url, { headers });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const tmp = dest + ".src";
    fs.writeFileSync(tmp, buf);
    execFileSync("sips", ["-Z", String(job.max), "-s", "format", "jpeg", "-s", "formatOptions", "80", tmp, "--out", dest], {
      stdio: "ignore",
    });
    fs.unlinkSync(tmp);
    console.log("ok", job.out, Math.round(fs.statSync(dest).size / 1024) + "kb");
  } catch (error) {
    console.error("fail", job.out, job.url, String(error));
  }
}

fs.writeFileSync(
  path.join(root, "data", "images.json"),
  JSON.stringify(
    {
      hero: heroSources.map((_, i) => `assets/img/hero-${String(i + 1).padStart(2, "0")}.jpg`),
      magazines: magazines.map((_, i) => `assets/img/magazine-${String(i + 1).padStart(2, "0")}.jpg`),
      covers: covers.map((_, i) => `assets/img/cover-${String(i + 1).padStart(2, "0")}.jpg`),
    },
    null,
    2,
  ),
);
