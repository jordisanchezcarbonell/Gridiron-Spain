"use client";
import { useState, useSyncExternalStore } from "react";
import type { Locale } from "@/types";

const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
};

export function Challenge({
  day,
  locale,
  choices,
  answer,
}: {
  day: string;
  locale: Locale;
  choices: number[];
  answer: number;
}) {
  const key = "pd-daily-" + day;
  const [picked, setPicked] = useState<number>();
  const saved = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return Number(localStorage.getItem(key));
      } catch {
        return 0;
      }
    },
    () => 0,
  );
  const choice = picked ?? (choices.includes(saved) ? saved : undefined);
  const es = locale === "es";
  return (
    <>
      <div className="my-7 grid grid-cols-3 gap-3">
        {choices.map((n) => (
          <button
            type="button"
            key={n}
            disabled={choice !== undefined}
            aria-pressed={choice === n}
            className={`border py-5 font-display text-4xl font-bold ${choice !== undefined && n === answer ? "bg-gold text-ink" : choice === n ? "bg-accent-strong text-white" : "border-line-strong bg-surface enabled:hover:border-gold"}`}
            onClick={() => {
              setPicked(n);
              try {
                localStorage.setItem(key, String(n));
              } catch {
                /* Storage optional. */
              }
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="font-bold">
        {choice !== undefined &&
          (choice === answer
            ? es
              ? "¡Correcto!"
              : "Correct!"
            : (es ? "La respuesta correcta es " : "The correct answer is ") + answer + ".")}
      </p>
    </>
  );
}
