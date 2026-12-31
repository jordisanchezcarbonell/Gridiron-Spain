import type { Source } from "@/types/common";
import { navySources } from "./navy";
import { nflJornada162026Sources } from "./nfl-jornada-16-2026";
import { collegeFootballGuiaSources } from "./college-football-guia";
import { spainSources } from "./spain";
import { madridEuropeSources } from "./madrid-europe";
import { originsSources } from "./origins";
import { texasOhioStateSources } from "./texas-ohio-state";
import { week4Sources } from "./week4-2026";
import { ncaaWeek7Sources } from "./ncaa-week7-2026";
import { nflWeek3Sources } from "./nfl-week-3-2026";
import { nfeloSources } from "./nfelo";
import { rankingsSources } from "./rankings-2026";
import { spainTeamsSources } from "./spain-teams-2026";
import { nflMadrid2026Sources } from "./nfl-madrid-2026";
import { nflMadrid2026CronicaSources } from "./nfl-madrid-2026-cronica";
import { agendaSources } from "./agenda-2026";
import { nationalTeamSources } from "./national-teams-2026";
import { armyNavyCfpSources } from "./army-navy-cfp-2026";
import { armyNavy2026CronicaSources } from "./army-navy-2026-cronica";
import { finde20261017Sources } from "./finde-2026-10-17";
import { finde20261024Sources } from "./finde-2026-10-24";
import { finde20261031Sources } from "./finde-2026-10-31";
import { finde20261107Sources } from "./finde-2026-11-07";
import { equiposNflSources } from "./equipos-nfl";
import { futbolAmericanoValenciaSources } from "./futbol-americano-valencia";
import { jamesMadisonTroy2026Sources } from "./james-madison-troy-2026";
import { syracuseSmu2026Sources } from "./syracuse-smu-2026";
import { reglasFlagFootballSources } from "./reglas-flag-football";
import { censoEspanolesSources } from "./censo-espanoles-2026";
import { copaCatalana2026Sources } from "./copa-catalana-2026";
import { finde20261114Sources } from "./finde-2026-11-14";
import { finde20261121Sources } from "./finde-2026-11-21";
import { thanksgiving2026Sources } from "./thanksgiving-2026";
import { copaEspana2026Sources } from "./copa-espana-2026";
import { superBowlLxiSources } from "./super-bowl-lxi";
import { guias202611Sources } from "./guias-2026-11";
import { empezarAJugarSources } from "./empezar-a-jugar";
import { zaragoza2026Sources } from "./zaragoza-2026";
import { sevilla2026Sources } from "./sevilla-2026";
import { cfp2026CuadroSources } from "./cfp-2026-cuadro";
import { finde20261128Sources } from "./finde-2026-11-28";
import { finde20261212Sources } from "./finde-2026-12-12";
import { nflDiciembre2026Sources } from "./nfl-diciembre-2026";
import { nflAcademy2027Sources } from "./nfl-academy-2027";
import { jackBicknellSources } from "./jack-bicknell";

/**
 * Central source registry. Every team, article, timeline event and fact
 * references sources by id. Keep ids stable: they are used in inline
 * citations as [[src:ID]].
 */
const audienceSource: Source = {
  id: "primer-down-tiktok-zernio",
  title: "Primer Down · TikTok Analytics",
  publisher: "Zernio",
  sourceType: "other",
  accessedAt: "2026-12-19",
  notes: {
    es: "Informe privado de la cuenta. Visualizaciones acumuladas de vídeos publicados, sin anuncios y sin repetir URL.",
    en: "Private account report. Cumulative views of published videos, excluding ads and duplicate URLs.",
  },
};

export const sources: Source[] = [audienceSource, ...spainSources, ...madridEuropeSources, ...originsSources, ...navySources, ...texasOhioStateSources, ...week4Sources, ...ncaaWeek7Sources, ...nflWeek3Sources, ...nfeloSources, ...rankingsSources, ...spainTeamsSources, ...nflMadrid2026Sources, ...agendaSources, ...nationalTeamSources, ...armyNavyCfpSources, ...finde20261017Sources, ...finde20261024Sources, ...equiposNflSources, ...futbolAmericanoValenciaSources, ...jamesMadisonTroy2026Sources, ...syracuseSmu2026Sources, ...reglasFlagFootballSources, ...finde20261031Sources, ...nflMadrid2026CronicaSources, ...finde20261107Sources, ...censoEspanolesSources, ...finde20261114Sources, ...copaCatalana2026Sources, ...finde20261121Sources, ...thanksgiving2026Sources, ...copaEspana2026Sources, ...superBowlLxiSources, ...guias202611Sources, ...empezarAJugarSources, ...zaragoza2026Sources, ...sevilla2026Sources, ...cfp2026CuadroSources, ...finde20261128Sources, ...armyNavy2026CronicaSources, ...finde20261212Sources, ...nflDiciembre2026Sources, ...nflAcademy2027Sources, ...jackBicknellSources, ...collegeFootballGuiaSources, ...nflJornada162026Sources];
