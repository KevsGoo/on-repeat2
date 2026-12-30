export interface TikTokHighlight {
  id: string;
  description: string;
}

/**
 * Curated On Repeat posts with their real captions.
 * Used on the home rail and to label known posts in the video archive.
 */
export const TIKTOK_HIGHLIGHTS: TikTokHighlight[] = [
  { id: "7656889494745943303", description: "Se cumplieron 3 años del lanzamiento de DATA de Tainy" },
  { id: "7636989123223473415", description: "Álvarito Díaz llegando al Listening Party de Omakase en Bogotá" },
  {
    id: "7599722224655912199",
    description: "Canción exclusiva de Bad Bunny en su último show en Medellín — DTMF World Tour",
  },
  { id: "7599768470141685010", description: "Bad Bunny cantando 'No Me Conoce' en su concierto en Medellín" },
  {
    id: "7613189102548094226",
    description: "Jowell & Randy en Bogotá con un show en 3D que lo tuvo todo",
  },
  {
    id: "7586421545917041938",
    description: "Mora cierra su tour 'Lo Mismo De La Otra Vez' en el Choliseo de Puerto Rico",
  },
  { id: "7570137429621869842", description: "Ousi y su gran Primera Musa Tour — una noche para no olvidar" },
  {
    id: "7567056838924061970",
    description: "Rauw Alejandro en concierto — Cosa Nuestra Tour en Bogotá",
  },
  {
    id: "7560088058868043020",
    description: "Eladio Carrión en Bogotá — DONKBRN World Tour, una de las mejores experiencias",
  },
];

export const TIKTOK_HIGHLIGHT_MAP = new Map(
  TIKTOK_HIGHLIGHTS.map((item) => [item.id, item.description])
);
