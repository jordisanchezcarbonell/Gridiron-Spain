import type { Source } from "@/types/common";

const A = "2026-12-31";
const ap = (key: string, title: string, id: number, publishedAt: string): Source => ({
  id: `espn-recap-${key}-2026`, title, publisher: "ESPN (crónica de AP)", url: `https://www.espn.com/nfl/recap/_/gameId/${id}`, publishedAt, accessedAt: A, sourceType: "press",
});

/**
 * Sources for the NFL Week 16 recap (24 to 28 December 2026). ESPN and FOX
 * agree on all sixteen scores and on every team's record. The playoff picture
 * and the Week 17 scenarios are the NFL's own, read after Giants–Lions.
 */
export const nflJornada162026Sources: Source[] = [
  { id: "espn-nfl-scoreboard-2026-week-16", title: "NFL Scoreboard — Week 16, 2026", publisher: "ESPN", url: "https://www.espn.com/nfl/scoreboard/_/week/16/year/2026/seasontype/2", accessedAt: A, sourceType: "press" },
  { id: "fox-nfl-scores-2026-week-16", title: "2026 NFL Week 16 Schedule and Scores", publisher: "FOX Sports", url: "https://www.foxsports.com/nfl/schedule?seasonType=reg&week=16&season=2026", accessedAt: A, sourceType: "press" },
  ap("bills-broncos", "Josh Allen’s late 46-yard TD stuns the Broncos, snapping Denver’s 18-game one-score streak", 401873142, "2026-12-26"),
  ap("packers-bears", "Swift scores 2 TDs as the Bears beat the Packers 21-19 to clinch playoff spot", 401873141, "2026-12-25"),
  ap("patriots-jets", "Jets soar past Patriots 34-0 as Cade Klubnik steps in after Geno Smith injures knee", 401873151, "2026-12-27"),
  ap("49ers-chiefs", "Mahomes throws 2 TD passes and the Chiefs shut down the 49ers' high-scoring offense in 20-9 victory", 401873153, "2026-12-28"),
  ap("giants-lions", "Gibbs scores 2 TDs, helps Lions hold on for 17-10 win over Giants to set up matchup with Bears", 401873155, "2026-12-29"),
  ap("jaguars-cowboys", "Trevor Lawrence throws for 2 TDs in return as Jaguars hang on to beat Cowboys 30-24", 401873154, "2026-12-28"),
  ap("browns-ravens", "Ravens blow another late lead, but this time they prevail 23-20 in overtime against Browns", 401873149, "2026-12-27"),
  ap("commanders-vikings", "Commanders get late stop in 17-10 win to keep Vikings from clinching", 401873147, "2026-12-27"),
  { id: "nfl-navidad-claves-2026", title: "Christmas tripleheader: What We Learned from Packers-Bears, Bills-Broncos, Rams-Seahawks", publisher: "NFL", url: "https://www.nfl.com/news/christmas-tripleheader-what-we-learned-from-packers-bears-bills-broncos-rams-seahawks", publishedAt: "2026-12-25", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-domingo-claves-2026-week-16", title: "2026 NFL season, Week 16: What We Learned from Sunday's games", publisher: "NFL", url: "https://www.nfl.com/news/2026-nfl-season-week-16-what-we-learned-from-sunday-s-games", publishedAt: "2026-12-27", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-st-brown-giants-2026", title: "Amon-Ra St. Brown leads Lions in win over Giants despite playing through broken rib", publisher: "NFL", url: "https://www.nfl.com/news/amon-ra-st-brown-leads-lions-in-win-over-giants-despite-playing-through-broken-rib", publishedAt: "2026-12-29", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-escenarios-2026-week-17", title: "Playoff-clinching scenarios for Week 17 of 2026 NFL season", publisher: "NFL", url: "https://www.nfl.com/news/playoff-clinching-scenarios-for-week-17-of-2026-nfl-season", publishedAt: "2026-12-29", accessedAt: A, sourceType: "league-official" },
  { id: "nfl-playoff-picture-2026-12-31", title: "NFL Playoff Picture 2026: Seeds & Clinching Scenarios", publisher: "NFL", url: "https://www.nfl.com/standings/playoff-picture/", accessedAt: A, sourceType: "league-official", caveat: { es: "La página cambia con cada partido.", en: "The page changes with every game." } },
  { id: "nfl-reg17-2026", title: "NFL 2026 Schedule – Week 17", publisher: "NFL", url: "https://www.nfl.com/schedules/2026/REG17/", accessedAt: A, sourceType: "league-official" },
  { id: "futbolenlatv-nfl-w17-2026", title: "Fútbol Americano en la tele en España", publisher: "FutbolenlaTV", url: "https://www.futbolenlatv.es/deporte/futbol-americano", accessedAt: A, sourceType: "press", caveat: { es: "Guía de televisión; la programación puede cambiar.", en: "TV listings; schedules can change." } },
  { id: "dazn-w17-giants-cowboys-2026", title: "Guía DAZN España · Giants @ Cowboys (en castellano)", publisher: "DAZN", url: "https://www.dazn.com/es-ES/schedule#:~:text=Giants%20%40%20Cowboys%20%28en%20castellano%29", accessedAt: "2027-01-01", sourceType: "other" },
  { id: "dazn-w17-lions-bears-2026", title: "Guía DAZN España · Lions @ Bears (en castellano)", publisher: "DAZN", url: "https://www.dazn.com/es-ES/schedule#:~:text=Lions%20%40%20Bears%20%28en%20castellano%29", accessedAt: "2027-01-01", sourceType: "other" },
  { id: "dazn-w17-eagles-49ers-2026", title: "Guía DAZN España · Eagles @ 49ers (en castellano)", publisher: "DAZN", url: "https://www.dazn.com/es-ES/schedule#:~:text=Eagles%20%40%2049ers%20%28en%20castellano%29", accessedAt: "2027-01-01", sourceType: "other" },
  { id: "dazn-w17-texans-packers-2026", title: "Guía DAZN España · Texans @ Packers (en castellano)", publisher: "DAZN", url: "https://www.dazn.com/es-ES/schedule#:~:text=Texans%20%40%20Packers%20%28en%20castellano%29", accessedAt: "2027-01-01", sourceType: "other" },
  { id: "dazn-w17-vikings-jets-2026", title: "Vikings @ Jets", publisher: "DAZN", url: "https://www.dazn.com/es-ES/home/1wfp8ins5ezxk1by86xfudju3y/121rfb8v5ux8910fa185wals89", accessedAt: "2027-01-01", sourceType: "other" },
];
