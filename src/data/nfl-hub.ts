export const results = {
  week: 14,
  season: 2026,
  sourceIds: ["espn-nfl-scoreboard-2026-week-14", "cbs-nfl-results-2026-week-14"],
  recap: "finde-heisman-jeremiah-smith-bills-packers-49ers-2026-12-12",
  games: [
    ["Bills", 40, 37, "Packers"],
    ["49ers", 27, 12, "Rams"],
    ["Seahawks", 38, 10, "Giants"],
    ["Bengals", 30, 20, "Chiefs"],
    ["Jaguars", 27, 9, "Steelers"],
  ],
} as const;

export const bowl = {
  kickoff: "2027-02-14T23:30:00Z",
  sourceIds: ["nfl-super-bowl-lxi-pregame"],
};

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
];
