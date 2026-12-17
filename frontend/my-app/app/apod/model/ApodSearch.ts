import type { ApodRange } from "./Apod";

const dayFormatter = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long", timeZone: "UTC" });
const monthFormatter = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric", timeZone: "UTC" });

export const toIsoDay = (date: Date) => date.toISOString().slice(0, 10);

// Polymorphic search: every kind knows its own days and texts,
// so the views never check which kind they show.
export abstract class ApodSearch {
  abstract readonly range: ApodRange;
  abstract readonly heading: string;
  abstract readonly emptyMessage: string;
}

class LatestSearch extends ApodSearch {
  readonly range = {};
  readonly heading = "Najnowsze zdjęcia";
  readonly emptyMessage = "Brak zdjęć w archiwum.";
}

class DaySearch extends ApodSearch {
  readonly range: ApodRange;
  readonly heading: string;
  readonly emptyMessage: string;

  constructor(day: string) {
    super();
    const label = dayFormatter.format(new Date(day));
    this.range = { start_date: day, end_date: day };
    this.heading = label;
    this.emptyMessage = `NASA nie opublikowała zdjęcia na dzień ${label}. Wybierz inną datę.`;
  }
}

class MonthSearch extends ApodSearch {
  readonly range: ApodRange;
  readonly heading: string;
  readonly emptyMessage: string;

  constructor(year: number, month: number) {
    super();
    const firstDay = new Date(Date.UTC(year, month - 1, 1));
    const lastDay = new Date(Date.UTC(year, month, 0));
    const label = monthFormatter.format(firstDay);
    this.range = { start_date: toIsoDay(firstDay), end_date: toIsoDay(lastDay) };
    this.heading = label;
    this.emptyMessage = `Brak zdjęć: ${label}. Wybierz inny miesiąc.`;
  }
}

function isDay(value: string): boolean {
  const date = new Date(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(date.getTime()) && toIsoDay(date) === value;
}

export type ApodSearchParams = Record<string, string | string[] | undefined>;

// Values that are not a real day or month fall back to the latest pictures.
export function createApodSearch({ date, month, year }: ApodSearchParams): ApodSearch {
  if (typeof date === "string" && isDay(date)) return new DaySearch(date);
  if (/^([1-9]|1[0-2])$/.test(String(month)) && /^\d{4}$/.test(String(year))) {
    return new MonthSearch(Number(year), Number(month));
  }
  return new LatestSearch();
}
