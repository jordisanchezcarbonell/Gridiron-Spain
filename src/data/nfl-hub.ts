import type { Milestone } from "@/lib/nfl";

export const results = {
  week: 15,
  season: 2026,
  sourceIds: ["espn-nfl-scoreboard-2026-week-15", "cbs-nfl-scoreboard-2026-week-15"],
  recap: "resultados-nfl-jornada-15-bills-bears-dracs-copa-2026-12-19",
  games: [
    ["Bills", 34, 28, "Bears"],
    ["Lions", 27, 24, "Vikings"],
    ["Broncos", 31, 30, "Raiders"],
    ["Panthers", 45, 20, "Bengals"],
    ["Jaguars", 16, 10, "Texans"],
    ["49ers", 31, 21, "Chargers"],
  ],
} as const;

export const bowl = {
  kickoff: "2027-02-14T23:30:00Z",
  sourceIds: ["nfl-super-bowl-lxi-pregame"],
};

/** Placeholders for the free calendar until each round has confirmed games in the agenda. */
export const freeMilestones: Milestone[] = [
  {
    id: "wild-card",
    from: "2027-01-16",
    to: "2027-01-18",
    title: { es: "NFL: Wild Card (horarios por confirmar)", en: "NFL: Wild Card (times to be confirmed)" },
    text: {
      es: "Mediaset da partidos de los playoffs en abierto. Partidos, canal y hora, por confirmar.",
      en: "Mediaset shows playoff games free-to-air. Games, channel and times to be confirmed.",
    },
    sourceIds: ["nfl-important-dates-2026-27", "madrid26-mediaset-season-launch"],
  },
  {
    id: "divisional",
    from: "2027-01-23",
    to: "2027-01-24",
    title: { es: "NFL: ronda divisional (horarios por confirmar)", en: "NFL: Divisional round (times to be confirmed)" },
    text: {
      es: "Mediaset da partidos de los playoffs en abierto. Partidos, canal y hora, por confirmar.",
      en: "Mediaset shows playoff games free-to-air. Games, channel and times to be confirmed.",
    },
    sourceIds: ["nfl-important-dates-2026-27", "madrid26-mediaset-season-launch"],
  },
  {
    id: "conference",
    from: "2027-01-31",
    to: "2027-01-31",
    title: { es: "NFL: finales de conferencia, en abierto", en: "NFL: conference championships, free-to-air" },
    text: {
      es: "Las dos finales, en abierto en Mediaset. Canal y hora, por confirmar.",
      en: "Both games free-to-air on Mediaset. Channel and times to be confirmed.",
    },
    sourceIds: ["nfl-important-dates-2026-27", "madrid26-mediaset-season-launch"],
  },
  {
    id: "super-bowl",
    from: "2027-02-14",
    to: "2027-02-14",
    kickoffUtc: bowl.kickoff,
    title: { es: "Super Bowl LXI, en abierto", en: "Super Bowl LXI, free-to-air" },
    text: {
      es: "En abierto en Mediaset. Canal por confirmar.",
      en: "Free-to-air on Mediaset. Channel to be confirmed.",
    },
    sourceIds: ["nfl-important-dates-2026-27", "madrid26-mediaset-season-launch", "nfl-super-bowl-lxi-pregame"],
  },
];

export const questions = [
  {
    es: "¿Cuántos equipos juegan en la NFL?",
    en: "How many teams play in the NFL?",
    choices: [28, 30, 32],
    answer: 32,
    sourceIds: ["equipos-nfl-nfl-teams"],
  },
  {
    es: "¿Cuántos equipos entran en los playoffs de la NFL?",
    en: "How many teams make the NFL playoffs?",
    choices: [12, 14, 16],
    answer: 14,
    sourceIds: ["nbc-formato-playoffs-nfl"],
  },
  {
    es: "¿Cuántas cintas lleva cada jugador de flag 5×5?",
    en: "How many flags does each player wear in 5-on-5 flag football?",
    choices: [2, 3, 4],
    answer: 2,
    sourceIds: ["fefa-reglamento-flag-2023"],
  },
  {
    es: "¿Cuántos pases de touchdown lanzó Burrow en Madrid en 2026?",
    en: "How many touchdown passes did Burrow throw in Madrid in 2026?",
    choices: [2, 3, 4],
    answer: 3,
    sourceIds: ["espn-bengals-falcons-madrid-2026"],
  },
  {
    es: "¿Cuántos equipos hay en cada división de la NFL?",
    en: "How many teams are in each NFL division?",
    choices: [4, 6, 8],
    answer: 4,
    sourceIds: ["equipos-nfl-nfl-division-standings-2026"],
  },
  {
    es: "¿Cuántos equipos descansan en la primera ronda de playoffs entre las dos conferencias?",
    en: "How many teams across both conferences get a first-round bye?",
    choices: [1, 2, 4],
    answer: 2,
    sourceIds: ["nbc-formato-playoffs-nfl"],
  },
  {
    es: "¿Cuántos segundos marca el reloj de jugada en flag 5×5?",
    en: "How many seconds are on the play clock in 5-on-5 flag?",
    choices: [15, 20, 25],
    answer: 25,
    sourceIds: ["fefa-reglamento-flag-2023"],
  },
  {
    es: "¿A cuántos puntos empataron Ravens y Steelers en la jornada 15 de 2026?",
    en: "How many points did the Ravens and Steelers each score in their 2026 Week 15 tie?",
    choices: [10, 13, 16],
    answer: 13,
    sourceIds: ["espn-nfl-scoreboard-2026-week-15", "cbs-nfl-scoreboard-2026-week-15"],
  },
  {
    es: "¿Cuántas Copas de España tienen los Badalona Dracs tras ganar la de 2026?",
    en: "How many Copa de España titles do the Badalona Dracs have after winning in 2026?",
    choices: [7, 8, 9],
    answer: 9,
    sourceIds: ["bdn-final-copa-2026", "fefa-final-copa-2026-previa"],
  },
];
