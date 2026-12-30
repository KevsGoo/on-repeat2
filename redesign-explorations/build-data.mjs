import fs from "node:fs";
import path from "node:path";

const root = path.dirname(new URL(import.meta.url).pathname);
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, "data", name), "utf8"));

const magazines = read("magazines.json");
const covers = read("cover_images.json");
const videos = read("tiktok_videos.json");
const images = read("images.json");

const captions = new Map([
  ["7656889494745943303", "Se cumplieron 3 años del lanzamiento de DATA de Tainy"],
  ["7636989123223473415", "Álvarito Díaz llegando al Listening Party de Omakase en Bogotá"],
  ["7599722224655912199", "Canción exclusiva de Bad Bunny en su último show en Medellín — DTMF World Tour"],
  ["7599768470141685010", "Bad Bunny cantando 'No Me Conoce' en su concierto en Medellín"],
  ["7613189102548094226", "Jowell & Randy en Bogotá con un show en 3D que lo tuvo todo"],
  ["7586421545917041938", "Mora cierra su tour 'Lo Mismo De La Otra Vez' en el Choliseo de Puerto Rico"],
  ["7570137429621869842", "Ousi y su gran Primera Musa Tour — una noche para no olvidar"],
  ["7567056838924061970", "Rauw Alejandro en concierto — Cosa Nuestra Tour en Bogotá"],
  ["7560088058868043020", "Eladio Carrión en Bogotá — DONKBRN World Tour, una de las mejores experiencias"],
]);

const highlights = [
  "7656889494745943303",
  "7636989123223473415",
  "7599722224655912199",
  "7599768470141685010",
  "7613189102548094226",
  "7586421545917041938",
  "7570137429621869842",
  "7567056838924061970",
  "7560088058868043020",
].map((id) => ({
  id,
  description: captions.get(id),
  url: `https://www.tiktok.com/@onrepeat.col/video/${id}`,
}));

const archive = videos.map((video, index) => ({
  id: video.video_id,
  url: video.tiktok_url,
  description: captions.get(video.video_id) || "Video en vivo",
  curated: captions.has(video.video_id),
  n: index + 1,
}));

const magazineData = magazines.map((m, index) => ({
  id: m.id,
  title: m.title,
  artist: m.artista,
  slug: m.slug,
  cover: images.magazines[index],
  date: m.created_at?.slice(0, 10) || "",
  description: m.descripcion || "",
  excerpt:
    (m.descripcion || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)[0] || "",
}));

const coverData = covers.map((c, index) => ({
  id: c.id,
  title: c.title || "",
  artist: c.description || "",
  image: images.covers[index],
  n: index + 1,
}));

const content = {
  brand: {
    name: "On Repeat",
    descriptor: "Medio musical y productora audiovisual",
    city: "Bogotá · Colombia",
    email: "onrepeattco@gmail.com",
    site: "onrepeat.com.co",
    instagram: "https://www.instagram.com/onrepeat.col/",
    tiktok: "https://www.tiktok.com/@onrepeat.col",
    spotify:
      "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
    playlist: "https://open.spotify.com/playlist/0NTACLAKc1JkVPfMBEty9L",
    playlistEmbed:
      "https://open.spotify.com/embed/playlist/0NTACLAKc1JkVPfMBEty9L?utm_source=generator&theme=0",
  },
  hero: {
    images: images.hero,
    deck: "Medio musical y productora audiovisual. Contenido de conciertos, magazines y cultura urbana desde Bogotá.",
    line: "Sin fórmulas, sin atajos: presencia real en la escena, contada con criterio editorial y producción propia.",
    stamp: "Registro 2026",
  },
  manifesto: {
    title: "Somos más que fans",
    lede: "Lo vivimos, lo sentimos y lo celebramos.",
    body: "Sí, somos fans. Fans de verdad, de los que conocen cada canción, cada letra, cada momento que marcó. Pero On Repeat va más allá de eso. Creemos en el arte detrás de cada track, en el proceso creativo de cada artista, en la cultura que construye la música urbana día a día. No solo consumimos contenido: lo vivimos, lo sentimos y lo celebramos. Porque apoyar la música es apoyar a quienes la hacen posible, y eso es algo que llevamos en el ADN.",
    poster: "assets/concert-fans-poster.jpg",
    video: "assets/concert-fans.MP4",
  },
  metrics: [
    {
      value: "1.4M",
      label: "de Views y Contando",
      short: "Views y contando",
      description:
        "Desde el primer video en septiembre arrancamos sin parar. En menos de 180 días y con 95 videos construimos una audiencia real que consume, comenta y comparte. Esto no fue suerte, fue consistencia.\n\nEso es un promedio de 7,800 views por día durante 6 meses seguidos, sin pausas, sin virales comprados, sin trucos. Solo contenido que la gente quería ver.",
    },
    {
      value: "14.3%",
      label: "de Engagement Rate",
      short: "Engagement rate",
      description:
        "El promedio en TikTok es 2-5%. Nosotros triplicamos eso. Más de 200K likes y una comunidad que no solo ve, sino que reacciona, opina y está presente.\n\nDetrás de ese número hay +612 comentarios de personas debatiendo, recomendando y descubriendo música nueva, y +8,255 visitas al perfil de gente que llegó a un video y quiso saber más.",
    },
    {
      value: "14,700",
      label: "Views por Video",
      short: "Views por video",
      description:
        "Cada pieza de contenido que publicamos promedia 14,700 views. No hay fórmula secreta, música buena, criterio real y un formato que engancha desde el primer segundo.",
    },
    {
      value: "95",
      label: "Videos. Un Solo Objetivo.",
      short: "Videos publicados",
      description:
        "Hablar de música como nadie más lo hace. Conciertos en vivo, reviews, playlists que importan, tendencias antes que todos. En menos de 6 meses cubrimos géneros, épocas y artistas de todo el espectro musical.",
    },
  ],
  proof: "95 videos · 1.4M views · 14.3% engagement",
  proofSub: "180 días · Bogotá, Colombia",
  magazines: magazineData,
  covers: coverData,
  highlights,
  archive,
  playlist: {
    title: "La banda sonora",
    deck: "Las canciones que suenan todos nuestros días, en los conciertos y en el feed. Seleccionadas por el equipo de On Repeat, actualizadas cada semana.",
    quote: "La música que tenemos On Repeat.",
    body: "Una selección viva de lo que está sonando en la escena: lanzamientos, clásicos recientes y canciones que se quedan. Curada por On Repeat, no por un algoritmo.",
    note: "Playlist semanal · Spotify · On Repeat",
  },
  content: {
    title: "De los mejores contenidos en Bogotá",
    deck: "No hay fórmulas, no hay atajos: hay pasión pura detrás de cada video, cada toma y cada momento que capturamos.",
    quote: "Cada artista merece que su show sea recordado como se merece.",
    body: "Todo lo que hacemos en On Repeat nace del corazón. No hay fórmulas, no hay atajos: hay pasión pura detrás de cada video, cada toma y cada momento que capturamos. Nos exigimos al máximo porque queremos ser referentes del contenido de conciertos y música urbana en Bogotá, y porque cada artista merece que su show sea recordado como se merece. Cuando un artista confía en nosotros, sabe que va a recibir calidad, entrega y amor genuino por lo que hacemos.",
    capabilities: [
      "Cobertura de conciertos",
      "Producción audiovisual",
      "Magazines editoriales",
      "Playlists y curaduría",
    ],
  },
  production: {
    title: "Producción",
    deck: "Contenido audiovisual para artistas, sellos, promotoras y marcas. El mismo criterio que ves en nuestro trabajo, aplicado a tu proyecto.",
    promise:
      "Cada proyecto se piensa desde cero: alcance, entregables y tiempos se definen contigo.",
    quote:
      "Si eres una empresa, promotora, sello, artista o marca que quiere conectar con la escena urbana de verdad, hablemos.",
    quote2: "Cada artista merece que su show sea recordado como se merece.",
    closing: "Del concierto al corte final.",
    body: "Cobertura, edición y entrega con el criterio editorial de On Repeat. Si el proyecto lo pide, también lo pensamos contigo desde cero.",
    steps: [
      { title: "Conversamos", text: "Nos cuentas la idea, el artista o la marca." },
      { title: "Definimos", text: "Alcance, entregables y tiempos según el proyecto." },
      { title: "Producimos", text: "Cobertura, edición y entrega con nuestro criterio." },
    ],
  },
  team: [
    { name: "KEVSGOO", handle: "@kevsgoo", href: "https://www.instagram.com/kevsgoo/" },
    { name: "JULIAANASEP", handle: "@juliaanasep", href: "https://www.instagram.com/juliaanasep/" },
  ],
  channels: [
    { label: "TikTok", detail: "@onrepeat.col", href: "https://www.tiktok.com/@onrepeat.col" },
    {
      label: "Instagram",
      detail: "@onrepeat.col",
      href: "https://www.instagram.com/onrepeat.col/",
    },
    {
      label: "Spotify",
      detail: "Playlist oficial",
      href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
    },
  ],
};

fs.writeFileSync(path.join(root, "data", "content.json"), JSON.stringify(content, null, 2));
fs.writeFileSync(
  path.join(root, "data", "content.js"),
  `/* On Repeat — real content snapshot for exploration prototypes.\n   Generated from the live Supabase tables and the existing site copy.\n   Do not treat as production data. */\nwindow.OR = ${JSON.stringify(content, null, 2)};\n`,
);
console.log("content.js", Math.round(fs.statSync(path.join(root, "data", "content.js")).size / 1024) + "kb");
