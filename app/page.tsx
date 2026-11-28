import { headers } from "next/headers";
import Link from "next/link";
import { dictionaries, resolveLocale } from "@/lib/i18n";
import { withoutLocation } from "@/lib/calendar";
import { replyDeadlineDate } from "@/lib/event";
import { formatDate } from "@/lib/party";
import { eventStore, replyStore } from "@/lib/stores";
import AddToCalendar from "./add-to-calendar";
import RacingCar from "./racing-car";
import LangSync from "./lang-sync";
import RsvpForm from "./rsvp-form";

const checker =
  "repeating-conic-gradient(#111 0% 25%, #fff 0% 50%) 50% / 28px 28px";

export default async function Home(props: PageProps<"/">) {
  const { lang } = await props.searchParams;
  const locale = resolveLocale(lang, (await headers()).get("accept-language"));
  const t = dictionaries[locale];
  const other = locale === "en" ? "es" : "en";
  const event = await eventStore.get();
  const deadline = replyDeadlineDate(event);
  const open = await replyStore.repliesOpen();

  const rows: [string, React.ReactNode][] = [
    [t.date, formatDate(event.date, locale)],
    [t.time, event.time ?? t.tbd],
    [t.where, t.whereHidden],
    ...(event.clothingSize ? [[t.clothingSize, event.clothingSize] as [string, string]] : []),
    [t.rsvpBy, deadline ? formatDate(deadline, locale) : t.tbd],
  ];

  return (
    <main className="min-h-screen bg-page text-paper">
      <LangSync locale={locale} />
      <div className="h-7" style={{ background: checker }} />
      <RacingCar emblem={event.emblem} initial={event.childFirstName} />
      <section className="mx-auto max-w-xl px-5 py-10 text-center">
        <div className="flex justify-end">
          <Link
            href={`/?lang=${other}`}
            hrefLang={other}
            className="rounded-full border border-accent px-3 py-1 text-sm font-bold text-accent hover:bg-accent hover:text-ink"
          >
            🌐 {t.switchTo}
          </Link>
        </div>
        <p className="mt-4 text-sm font-bold uppercase tracking-[0.3em] text-accent">
          {t.startEngines}
        </p>
        <h1 className="mt-2 text-5xl font-black uppercase italic leading-tight text-hot-light">
          {t.title(event.childFirstName)}
        </h1>
        <p className="mt-3 text-page-muted">{t.invited(event.childName, event.theme, event.childAge)}</p>

        <dl className="mt-8 grid gap-3 rounded-2xl border-2 border-dashed border-accent p-5 text-left">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4">
              <dt className="font-bold text-accent">{k}</dt>
              <dd className="text-right">{v}</dd>
            </div>
          ))}
        </dl>
        <AddToCalendar event={withoutLocation(event)} locale={locale} />

        <h2 className="mt-10 mb-4 text-2xl font-extrabold uppercase text-accent">
          {t.inRace}
        </h2>
        {open ? (
          <RsvpForm locale={locale} />
        ) : (
          <p role="status" className="rounded-2xl bg-paper p-6 text-xl font-extrabold text-ink shadow-xl">
            {t.repliesClosed}
          </p>
        )}
      </section>
      <div className="h-7" style={{ background: checker }} />
    </main>
  );
}
