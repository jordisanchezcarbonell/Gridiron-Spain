import { connection } from "next/server";
import { resolveLocale } from "@/lib/i18n/params";
import { buildMetadata } from "@/lib/seo/metadata";
import { href } from "@/lib/i18n/routes";
import { dailyIndex, madridDay } from "@/lib/nfl";
import { getRepository } from "@/lib/repositories";
import { questions } from "@/data/nfl-hub";
import { Challenge } from "@/components/nfl/Challenge";

export async function generateMetadata({ params }: PageProps<"/[lang]/reto">) {
  const locale = resolveLocale((await params).lang);
  return buildMetadata({
    locale,
    routeKey: "daily",
    title: locale === "es" ? "Reto diario de fútbol americano" : "Daily American football quiz",
    description:
      locale === "es"
        ? "Juega una pregunta de fútbol americano cada día y consulta la fuente."
        : "Play a daily football question and check the source.",
  });
}
export default async function Daily({ params }: PageProps<"/[lang]/reto">) {
  await connection();
  const locale = resolveLocale((await params).lang);
  const es = locale === "es";
  const day = madridDay(new Date());
  const q = questions[dailyIndex(day, questions.length)];
  const sources = await getRepository().getSourcesByIds(q.sourceIds);
  return (
    <section className="container-prose py-14">
      <p className="font-mono text-gold">
        {es ? "RETO DIARIO" : "DAILY QUIZ"} · {day}
      </p>
      <h1 className="display display-sm mt-4">{q[locale]}</h1>
      <Challenge key={day} locale={locale} day={day} choices={q.choices} answer={q.answer} />
      <p className="my-4 text-paper-2">
        {es
          ? "Un intento por dispositivo. La pregunta cambia a medianoche en Madrid."
          : "One try per device. The question changes at midnight in Madrid."}
      </p>
      {sources.map((s) => (
        <a key={s.id} href={s.url} className="text-sm text-gold underline">
          {s.title}
        </a>
      ))}
      <div className="mt-8 flex flex-wrap gap-5 border-t border-line pt-5 font-bold">
        <a href={href(locale, "quiz")}>{es ? "Elige tu equipo NFL" : "Pick your NFL team"} →</a>
        <a href={href(locale, "nflToday")}>{es ? "NFL hoy" : "NFL today"} →</a>
      </div>
    </section>
  );
}
