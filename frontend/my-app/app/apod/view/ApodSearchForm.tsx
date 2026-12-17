import Form from "next/form";
import Link from "next/link";
import { connection } from "next/server";
import { ScienceIcon } from "../../components/ScienceIcon";
import { toIsoDay } from "../model/ApodSearch";

const FIRST_DAY = "1995-06-16";
const FIRST_YEAR = 1995;

const monthFormatter = new Intl.DateTimeFormat("pl-PL", { month: "long", timeZone: "UTC" });
const months = Array.from({ length: 12 }, (_, index) => ({
  value: index + 1,
  label: monthFormatter.format(new Date(Date.UTC(2000, index, 1))),
}));

const formClass = "flex flex-col gap-3 rounded-xl border border-line bg-panel p-5";
const legendClass = "text-sm font-semibold text-foreground";
const fieldClass =
  "min-h-[52px] min-w-32 flex-1 rounded-lg border border-[#435574] bg-background px-4 text-base text-foreground focus-visible:outline-offset-1";

// Two independent searches: by an exact day and by a month with a year.
export async function ApodSearchForm({ firstDay }: { firstDay?: string }) {
  await connection();
  const today = toIsoDay(new Date());
  const [year, month] = (firstDay ?? today).split("-").map(Number);
  const years = Array.from({ length: Number(today.slice(0, 4)) - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index).reverse();

  return (
    <div key={firstDay} role="search" className="grid gap-4 lg:grid-cols-2">
      <Form action="/apod" scroll={false} className={formClass}>
        <label htmlFor="date" className={legendClass}>Dokładna data</label>
        <div className="flex flex-wrap gap-3">
          <input id="date" name="date" type="date" required min={FIRST_DAY} max={today} defaultValue={firstDay ?? today} className={fieldClass} />
          <SubmitButton />
        </div>
      </Form>
      <Form action="/apod" scroll={false} className={formClass}>
        <span className={legendClass}>Miesiąc i rok</span>
        <div className="flex flex-wrap gap-3">
          <select name="month" aria-label="Miesiąc" defaultValue={month} className={fieldClass}>
            {months.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
          <select name="year" aria-label="Rok" defaultValue={year} className={fieldClass}>
            {years.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <SubmitButton />
        </div>
      </Form>
      {firstDay && (
        <Link href="/apod" scroll={false} className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-accent hover:underline">
          <ScienceIcon name="arrow" className="size-4 rotate-180" /> Wróć do najnowszych
        </Link>
      )}
    </div>
  );
}

function SubmitButton() {
  return (
    <button
      type="submit"
      className="flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-[#090f20] hover:bg-[#c3d7ff]"
    >
      Szukaj <ScienceIcon name="search" />
    </button>
  );
}
