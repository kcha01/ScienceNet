"use client";

import { useState } from "react";
import { ScienceIcon } from "../../components/ScienceIcon";
import type { ApodBatch } from "../model/Apod";
import { ApodCard } from "./ApodCard";

type ApodGalleryProps = {
  firstBatch: ApodBatch;
  startDate?: string;
};

// Shows the first batch and appends the next one on every click.
export function ApodGallery({ firstBatch, startDate }: ApodGalleryProps) {
  const [entries, setEntries] = useState(firstBatch.entries);
  const [nextEndDate, setNextEndDate] = useState(firstBatch.next_end_date);
  const [status, setStatus] = useState<"idle" | "loading" | "failed">("idle");
  const loading = status === "loading";

  const loadMore = async (endDate: string) => {
    setStatus("loading");
    try {
      const params = new URLSearchParams({ end_date: endDate, ...(startDate && { start_date: startDate }) });
      const response = await fetch(`/api/apod?${params}`);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const batch: ApodBatch = await response.json();
      setEntries((current) => [...current, ...batch.entries]);
      setNextEndDate(batch.next_end_date);
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {entries.map((entry) => (
          <ApodCard key={entry.date} entry={entry} />
        ))}
      </div>
      <p role="status" className="mt-7 text-center font-mono text-sm text-muted">
        Pokazano: {entries.length}
      </p>
      {status === "failed" && (
        <p role="alert" className="mt-3 text-center text-sm text-red-300">
          Nie udało się załadować kolejnych zdjęć. Spróbuj ponownie.
        </p>
      )}
      {nextEndDate && (
        <button
          type="button"
          disabled={loading}
          onClick={() => loadMore(nextEndDate)}
          className="mx-auto mt-4 flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-lg border border-[#526782] bg-panel px-5 text-sm font-semibold text-accent hover:border-accent disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Ładowanie…" : "Załaduj kolejne"} <ScienceIcon name="down" />
        </button>
      )}
    </>
  );
}
