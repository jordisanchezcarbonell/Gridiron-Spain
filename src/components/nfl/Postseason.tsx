"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/types";
import { divisional, playoffSlug, bowlSlug } from "@/lib/nfl";
import { href } from "@/lib/i18n/routes";

export function Countdown({ locale, kickoff }: { locale: Locale; kickoff: string }) {
  const es = locale === "es";
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.ceil((Date.parse(kickoff) - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [kickoff]);
  return (
    <section className="mb-9 border-t-4 border-accent bg-surface p-5">
      <h2 className="font-display text-2xl font-bold">
        Super Bowl LXI · {es ? "15 feb · 00:30 peninsular" : "15 Feb · 00:30 mainland Spain"}
      </h2>
      {left === 0 ? (
        <p>{es ? "Ya pasó la hora prevista de inicio." : "Scheduled kickoff has passed."}</p>
      ) : (
        <div role="timer" className="my-5 grid grid-cols-4 gap-1 text-center">
          {(es ? ["Días", "Horas", "Min", "Seg"] : ["Days", "Hours", "Min", "Sec"]).map((label, i) => (
            <div key={label} className="bg-ink py-3">
              <b className="block font-mono text-2xl text-gold">
                {left === undefined
                  ? "–"
                  : String(Math.floor(left / [86400, 3600, 60, 1][i]) % [10000, 24, 60, 60][i]).padStart(
                      2,
                      "0",
                    )}
              </b>
              {label}
            </div>
          ))}
        </div>
      )}
      <a className="text-gold underline" href={href(locale, "articles", playoffSlug)}>
        {es ? "Simular los playoffs" : "Simulate the playoffs"}
      </a>
    </section>
  );
}

export function Bracket({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [names, setNames] = useState<Record<string, string>>({});
  const label = (side: string, n: number) => names[side + n]?.trim() || side + " #" + n;
  function pick(side: string, round: number, index: number, n: number) {
    const next = { ...picks };
    for (const key of Object.keys(next))
      if (key === "final" || (key.startsWith(side) && Number(key[3]) > round)) delete next[key];
    next[side + round + index] = n;
    setPicks(next);
  }
  const sides = ["AFC", "NFC"];
  const champions = sides.map((side) => picks[side + "20"]);
  const button = (active: boolean) =>
    "min-w-0 break-words border px-2 py-2 text-sm font-bold " +
    (active ? "border-gold bg-gold text-ink" : "border-line-strong bg-ink hover:border-gold");
  return (
    <section className="mb-8 border-t-4 border-accent bg-surface p-4">
      <h2 className="font-display text-2xl font-bold">
        {es ? "Simula los playoffs" : "Simulate the playoffs"}
      </h2>
      <p className="my-3 text-sm text-paper-2">
        {es
          ? "Tu pronóstico por posición inicial. Elige a los ganadores de cada cruce. El número 1 descansa y recibe al peor clasificado que avance."
          : "Your prediction by seed. Pick each winner. The top seed gets a bye and hosts the lowest remaining seed."}
      </p>
      <details className="mb-4">
        <summary className="cursor-pointer text-gold">
          {es ? "Personalizar equipos" : "Name the teams"}
        </summary>
        <div className="grid grid-cols-2 gap-3">
          {sides.map((side) => (
            <div key={side}>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <label key={n} className="mt-2 block text-sm">
                  {side} #{n}
                  <input
                    maxLength={24}
                    className="block w-full bg-ink p-2"
                    value={names[side + n] ?? ""}
                    onChange={(e) => setNames({ ...names, [side + n]: e.target.value })}
                  />
                </label>
              ))}
            </div>
          ))}
        </div>
      </details>
      <div className="grid gap-4 sm:grid-cols-2">
        {sides.map((side) => {
          const winners = [0, 1, 2].map((i) => picks[side + "0" + i]);
          const division = [0, 1].map((i) => picks[side + "1" + i]);
          const rounds = [
            [
              [2, 7],
              [3, 6],
              [4, 5],
            ],
            winners.every(Boolean) ? divisional(winners) : [],
            division.every(Boolean) ? [division] : [],
          ];
          return (
            <div key={side}>
              <h3 className="font-display text-xl font-bold text-gold">{side}</h3>
              {rounds.map(
                (pairs, r) =>
                  pairs.length > 0 && (
                    <div key={r}>
                      <p className="my-2 text-xs uppercase tracking-wider">
                        {["Wild Card", "Divisional", es ? "Final de conferencia" : "Conference final"][r]}
                      </p>
                      {pairs.map((pair, i) => (
                        <div key={i} className="mb-2 grid grid-cols-2 gap-1">
                          {pair.map((n) => {
                            const selected = picks[side + r + i] === n;
                            return (
                              <button
                                key={n}
                                aria-pressed={selected}
                                className={button(selected)}
                                onClick={() => pick(side, r, i, n)}
                              >
                                {label(side, n)}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  ),
              )}
            </div>
          );
        })}
      </div>
      {champions.every(Boolean) && (
        <div className="mt-5 border-t border-line pt-4">
          <h3 className="mb-2 font-bold">Super Bowl LXI</h3>
          <div className="grid grid-cols-2 gap-2">
            {sides.map((side, i) => (
              <button
                key={side}
                aria-pressed={picks.final === i}
                className={button(picks.final === i)}
                onClick={() => setPicks({ ...picks, final: i })}
              >
                {label(side, champions[i])}
              </button>
            ))}
          </div>
          {picks.final !== undefined && (
            <p role="status" className="mt-3 break-words font-bold text-gold">
              {es ? "Tu campeón" : "Your champion"} · {label(sides[picks.final], champions[picks.final])}
            </p>
          )}
        </div>
      )}
      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
        <button className="underline" onClick={() => setPicks({})}>
          {es ? "Reiniciar pronóstico" : "Reset picks"}
        </button>
        <a href={href(locale, "articles", bowlSlug)} className="text-gold underline">
          Super Bowl LXI →
        </a>
      </div>
    </section>
  );
}
