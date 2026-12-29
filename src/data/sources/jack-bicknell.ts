import type { Source } from "@/types/common";

const A = "2026-12-29";

/** Sources for the Jack Bicknell obituary. All pages were read on 29-12-2026. */
export const jackBicknellSources: Source[] = [
  { id: "globe-bicknell-obituary-2026", title: "Legendary Boston College football coach Jack Bicknell dead at 88", publisher: "The Boston Globe (Trevor Hass)", url: "https://www.bostonglobe.com/2026/12/21/sports/boston-college-jack-bicknell-obituary/", publishedAt: "2026-12-21", accessedAt: A, sourceType: "press", notes: { es: "Fecha, lugar y causa de la muerte según la familia; 11 temporadas en Barcelona.", en: "Date, place and cause of death according to the family; 11 seasons in Barcelona." } },
  { id: "globe-bicknell-brandt-2026", title: "Sunday football notes: Jack Bicknell's world view", publisher: "The Boston Globe (Ben Volin)", url: "https://bostonglobe.com/2026/12/26/sports/sunday-nfl-notebook-chase-young-justin-jefferson-bryce-young", publishedAt: "2026-12-26", accessedAt: A, sourceType: "press", notes: { es: "Recoge el mensaje de Andrew Brandt. Da un balance de 61-55 en Barcelona, que no cuadra con los resultados partido a partido.", en: "Carries Andrew Brandt's message. Gives a 61-55 record in Barcelona, which does not match the game-by-game results." } },
  { id: "ap-bicknell-2026", title: "Former Boston College coach Jack Bicknell dies at 88", publisher: "AP (via ESPN)", url: "https://www.espn.com/college-football/story/_/id/50850716/former-boston-college-coach-jack-bicknell-dies-88", publishedAt: "2026-12-21", accessedAt: A, sourceType: "press" },
  { id: "deseret-world-bowl-1997", title: "Dragons on top of World with Bowl win", publisher: "Deseret News", url: "https://www.deseret.com/1997/6/23/19320866/dragons-on-top-of-world-with-bowl-win/", publishedAt: "1997-06-23", accessedAt: A, sourceType: "press" },
  { id: "pfa-dragons-1991", title: "1991 Barcelona Dragons (WLAF)", publisher: "Pro Football Archives", url: "https://www.profootballarchives.com/1991wlafbar.html", accessedAt: A, sourceType: "other", notes: { es: "Resultados y asistencia. Las fichas de las demás temporadas, hasta 2003, dan a Bicknell como entrenador jefe.", en: "Results and attendance. The pages for every other season, through 2003, list Bicknell as head coach." } },
  { id: "pfa-dragons-1997", title: "1997 Barcelona Dragons (WLAF)", publisher: "Pro Football Archives", url: "https://www.profootballarchives.com/1997wlafbar.html", accessedAt: A, sourceType: "other" },
  { id: "pfa-dragons-1999", title: "1999 Barcelona Dragons (NFLE)", publisher: "Pro Football Archives", url: "https://www.profootballarchives.com/1999nflebar.html", accessedAt: A, sourceType: "other" },
  { id: "pfa-dragons-2001", title: "2001 Barcelona Dragons (NFLE)", publisher: "Pro Football Archives", url: "https://www.profootballarchives.com/2001nflebar.html", accessedAt: A, sourceType: "other" },
];
