export const madridDay = (instant: Date) =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(instant);

export const dailyIndex = (day: string, count: number) =>
  Math.floor(Date.parse(day + "T00:00:00Z") / 86400000) % count;

export function divisional(winners: number[]) {
  const [best, middle, worst] = [...winners].sort((a, b) => a - b);
  return [
    [1, worst],
    [best, middle],
  ];
}

export const playoffSlug = "playoffs-nfl-2027-calendario-fechas-horarios-espana";
export const bowlSlug = "super-bowl-2027-fecha-horario-espana-donde-verla";
