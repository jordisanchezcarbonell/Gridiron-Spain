# Rankings and agenda refresh routines

Weekly procedures for keeping `/rankings` and `/agenda` current. Rankings run every Monday and the agenda every Thursday, each as a scheduled Claude routine that commits **directly to `main`** (decided 2026-10-06: the editor is not always around to merge PRs). There is no human review before publishing, so the verification rules below are the only safeguard: when in doubt, leave the old data.

Credibility rules from `CLAUDE.md` apply in full: never invent ranks, records, scores, names or stats. Every changed fact needs a source added to `src/data/sources/` and listed in the entity's `sourceIds`. If a value cannot be confirmed in at least one reliable source, leave the old data and say so in the run summary.

## 0. Decide what is due

Run `npm run content:check`. Every `stale` warning is a ranking that must be refreshed. Then apply the calendar below.

| Section | Files | Cadence | Active window |
|---|---|---|---|
| AP Top 25 | `src/data/rankings/ncaa.ts` | weekly (poll out on Sunday) | 23 Aug 2026 – 25 Jan 2027 |
| Heisman odds | `src/data/players/ncaa.ts` (`heisman`) | weekly | closed: the 12 Dec 2026 result was added on 16 Dec 2026 |
| 2027 Draft big board | `src/data/players/ncaa.ts` (`board`) | every 2 weeks, only if a newer full board exists | until the 2027 Draft (April) |
| LNFA results → ranking | `src/data/seasons/index.ts` (`lnfa-2026-27`), `src/data/rankings/spain.ts` | weekly | 16 Jan – 22 May 2027 |
| EFA / AFLE / ELF, Spaniards in Europe | `src/data/rankings/europe.ts`, `src/data/players/europe.ts` | first Monday of the month | always |
| National teams (results and fixtures) | `src/data/national-teams/index.ts` | weekly, whenever `content:check` warns that an upcoming game is in the past | always |
| Weekend recap article ("Qué pasó este finde") | `src/data/articles/finde-YYYY-MM-DD.ts` | weekly, every Monday when the previous agenda week had games | always |
| New Spanish clubs and players | `src/data/teams/*`, `src/data/players/spain.ts` | first Monday of the month | always |

Outside a section's window or cadence, skip it.

## 1. NCAA

- AP Top 25: confirm the full table (rank, team, record, first-place votes, previous rank) in at least two of: ESPN rankings page, a university athletics reprint, Bleacher Report, NCAA.com, AP. Replace `AP_WEEK_5`-style data (rename the constant and the ranking `id`/`title` to the new week), update `asOf` to the poll's release date, rewrite the `description` with that week's real storyline, and add the new sources.
- Heisman: same sportsbook and outlet as before when possible (DraftKings via NBC Sports). Only yardage-type stats that two sources agree on.
- Big board: replace only with a complete, dated board from ESPN, PFF, The Athletic or CBS; say which board in each note.

## 2. LNFA (from 16 January 2027)

- Add each week's results/records to the `lnfa-2026-27` season (FEFA match reports are the source).
- When the 2026-27 regular season has games, switch `src/data/rankings/spain.ts` to rank on 2026-27 records (same formula, bonuses only after play-offs), set `asOf` to the last matchday date and update the `title`/`description`.

## 3. Europe and players (monthly)

- Look for 2027 plans of EFA and AFLE, new Spanish signings, and anything that contradicts current data.
- New clubs: follow the shape in `src/data/teams/regions.ts`, `verificationStatus: "partial"` unless every field is sourced.

## 3b. National teams (weekly when due)

- When an `upcoming` game has been played, move it to `results` with Spain's score first and `result`, citing the FEFA or IFAF match report.
- Add newly announced fixtures (FEFA, IFAF) to `upcoming`. If FEFA and IFAF disagree, publish the newest official source and say so in the game `note`.
- New coaches or squads: update `coach`/`summary`; new standout players go in `src/data/players/spain.ts` with `nationalTeamId`.

## 3c. Weekend recap (every Monday)

Write a short bilingual story with the results of the weekend the latest agenda covered (`src/data/agenda/*`), in a new file `src/data/articles/finde-YYYY-MM-DD.ts` (Saturday's date), registered in `src/data/articles/index.ts`. Follow the shape of `src/data/articles/ncaaf-week-4-2026.ts`.

- Only games that were on the agenda, plus any Spain national-team game. Every score must be confirmed in two sources (official league/team site, ESPN, NFL.com, FEFA/IFAF); if a score cannot be confirmed, leave the game out.
- Facts only: score, one or two sourced details per game (e.g. who scored, a record). No invented quotes, stats or narratives.
- 400–700 words, `category` "nfl" or "ncaa" depending on what dominates, `status` "published", `verificationStatus` "verified" only if every claim is sourced, `heroImage` reused from an existing editorial image.
- Title names the 2–3 biggest results. Add new sources to `src/data/sources/agenda-2026.ts`.
- Update the national-team results too if Spain played (section 3b).

## 3d. Living guides (every Monday, until their event has passed)

Some articles are guides to a future event and say so in a "what is still to be confirmed" section. Each Monday, check whether any pending item now has an official answer and update the article (text, `updatedAt`, `lastVerifiedAt`, and a new source). Remove the item from the pending list once it is confirmed. Never fill a pending item from an unofficial listing.

| Article file | What to check | Until |
|---|---|---|
| `src/data/articles/super-bowl-lxi-guia.ts` | Kick-off time (00:30 Spanish time) and anthem singer added on 9 Dec 2026 from the NFL release. Still to check: Mediaset channel, the time its broadcast starts and its commentators. After 31 Jan 2027: the two teams. | 14 Feb 2027 |
| `src/data/articles/playoffs-nfl-2027.ts` | Every Monday until 10 Jan 2027: the "Así van" section (`asi-van`), with the seeding from nfl.com/standings/playoff-picture and ESPN and the week number in the subtitle and SEO text (Week 16 added on 28 Dec 2026, before Giants–Lions). After Week 18 (10 Jan 2027): Wild Card matchups and kick-off times in Spanish time, then each later round, and which games Mediaset shows. Any NFL change to the playoff format. | 14 Feb 2027 |
| `src/data/articles/donde-ver-nfl-espana-2026.ts` | Every Monday: the next CayoTV game (youtube.com/@CayoTV/streams) and what Netflix lists for Spain (help.netflix.com/es-es/node/129840). Netflix was missing until 21 Dec 2026. The Week 18 Netflix matchup is still to be confirmed. | 14 Feb 2027 |
| `src/data/articles/nfl-navidad-2026.ts` | Published on 21 Dec 2026. Before 25 Dec: any free-to-air Mediaset game for Week 16. Then closed. | 25 Dec 2026 |
| `src/data/articles/nfl-madrid-2027.ts` | Any official NFL, Real Madrid or Comunidad de Madrid announcement: designated team, opponent, date, stadium, ticket windows and prices. In the 2026 cycle these came on 2 Feb, 12 May, 5 Jun and 9 Jul. | the game itself (autumn 2027) |
| `src/data/articles/college-football-espana-donde-ver.ts` | Who shows the College Football Playoff in Spain, official DAZN and Disney+ prices, Spanish commentary. After Selection Day (6 Dec 2026): the matchups for each slot. | 26 Jan 2027 |
| `src/data/articles/cfp-2026-cuadro.ts` | First-round and quarter-final slots added on 9 Dec 2026. First round complete and quarterfinal matchups verified on 20 Dec. After each round (31 Dec-2 Jan, 15-16 Jan, 26 Jan): results confirmed in two sources and the next matchups with Spanish times. | 26 Jan 2027 |
| `src/data/articles/copa-espana-2026-previa.ts` | Kick-off (17:00, confirmed by the Dracs' ticket post) and tickets added on 9 Dec 2026. Final report linked on 19 Dec 2026 (Dracs 41-13 Voltors, FEFA and Badalona Comunicació). Closed. | 19 Dec 2026 |
| `src/data/articles/futbol-americano-zaragoza.ts` | Copa de Aragón final of 13 Dec 2026: result still unpublished on 16 Dec (checked fafa.es and both clubs' sites); keep looking, also for the semi-final score (FAFA 2-28 v club 8-28). The women's home opener: FEFA says 16 Jan 2027, the club's calendar says 23 Jan. Then, weekly from January: Hurricanes home-game dates and times against fefa.es/lnfa-2026-2027/ and the women's page; training times if the club publishes them. | 17 Apr 2027 |
| `src/data/articles/futbol-americano-sevilla.ts` | Copa de Andalucía final of 29 Nov 2026 added on 1 Dec 2026 (Jerez Jaguars 33-6 Mairena Blue Devils) from the federation match record; the federation's own news item was added on 9 Dec 2026, and a club or press report would still be the first independent source. Andalusian Flag Cup of 12 Dec 2026 added on 16 Dec (Sevilla Eagles 13-12 Alfacar Angels). Then monthly: whether an Andalusian tackle league or 2026-27 licence fees are published, and which competition Sevilla Linces play in. | 30 Jun 2027 |
| `src/data/articles/futbol-americano-mallorca.ts` | Published on 12 Dec 2026 from data already in the repository. Copa final added on 19 Dec 2026 (FEFA and Badalona Comunicació). Monthly: the club's claim of playing in Serie A since 2017-18 against FEFA, and weekly from January the Voltors' home games against fefa.es/lnfa-2026-2027/. | 22 May 2027 |
| `src/data/articles/futbol-americano-norte.ts` | Published on 12 Dec 2026. Copa de Aragón final of 13 Dec 2026 (Zaragoza Hurricanes v Gijón Mariners): result still unpublished on 16 Dec; add it from fafa.es and a second source. Weekly from 9 Jan 2027: results, kick-off times and venues of the LNFA 2 North group against fefa.es/lnfa-2-2026-2027/. Monthly: which competition Berserkers Torrelavega play in. | 20 Mar 2027 |
| `src/data/articles/futbol-americano-granada.ts` | Published on 13 Dec 2026 from data already in the repository. Monthly: the Granada Lions' ground and 2026-27 schedule and the Liga Andaluza format against andaluciafootball.es; whether Valkirias compete in 2026-27. | 30 Jun 2027 |
| `src/data/articles/lnfa-2-2026-27-calendario.ts` | Published on 13 Dec 2026 from fefa.es/lnfa-2-2026-2027/ (16 teams, three groups, 52 games). Weekly from 9 Jan 2027: results, kick-off times still TBD (all North, nine Madrid games), venues and any date change. Also: the play-off format, and whether Aragon, Valencia or Andalusia groups are added. | 30 Jun 2027 |
| `src/data/articles/como-empezar-a-jugar.ts` | FEFA licence prices for 2026-27 (fefa.es downloads; only the insurance rates are published, added on 9 Dec 2026), whether the FMFA publishes the amounts its assembly approved on 19 Sep 2026 (the minutes give none) or an updated Circular nº 2, any fees or ages published by the Catalan federation. Monthly is enough. | 31 Aug 2027 |

When an event has passed, add a short note at the top linking to the result and stop checking. Add new living guides to this table when they are published.

## Agenda (Thursdays)

Build next weekend's "Qué ver este finde" in a new file `src/data/agenda/YYYY-MM-DD.ts` (Saturday's date), following the shape of the previous week, and register it first in `src/data/agenda/index.ts`. Keep older weeks.

- Range: Saturday to Monday night US games (which end early Tuesday in Spain).
- NCAA: games involving AP top-10 teams, any top-25 vs top-25 game, Navy, and College GameDay's game. Kickoff and US network from FBSchedules or ESPN (TV slots are set 6–12 days ahead; if a time is still TBA, leave the game out).
- NFL: international games, games between teams with winning records, Sunday/Monday night, and any team playing in Madrid that season. Mediaset's free-to-air picks for the week (Mediaset or ElDesmarque, usually published Wednesday) go in `watchInSpain`; do not mark a game as watchable in Spain without a source. If it is free, the Spanish text must say "gratis" or "en abierto": the "Gratis hoy" block on `/nfl-hoy` and the `nfl-gratis.ics` calendar pick games by those words.
- Europe/Spain: finals and big games (GFL, AFLE, EFA), FEFA competitions and national-team games when there are any.
- Store `kickoffUtc` in UTC (`...Z`); the page converts to Madrid time. Check summer/winter time when converting from ET.
- `howToWatch`: reuse last week's entries unless the rights situation changed.
- If `src/data/agenda/YYYY-MM-DD.ts` for that Saturday already exists (an editor built it early), only fix or add games with newer confirmed info; never duplicate it.
- Fill `seo` with that week's search title (45 characters at most, e.g. "NFL jornada 17: horarios en España y TV") and description (160). Without it the page falls back to the generic title.
- Commit to `main`: `feat: agenda YYYY-MM-DD`.

## 4. Validate and publish

```
npm run content:check   # must pass; no stale warnings left for refreshed sections
npx tsc --noEmit
npm run build
```

Only if all three pass: `git pull --rebase origin main`, one commit `chore: rankings refresh YYYY-MM-DD`, `git push origin main` (never force-push; if the push is rejected, pull and retry once). If validation fails and you cannot fix it, push nothing. The final summary (and push notification) lists: what changed per section, every new source, anything that could not be verified (left untouched), and discrepancies between sources. If nothing was due or nothing changed, do not commit.
