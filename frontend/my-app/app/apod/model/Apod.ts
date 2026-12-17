// Shape of one Astronomy Picture of the Day returned by the backend.
export type ApodEntry = {
  date: string;
  title: string;
  media_type: string;
  explanation: string;
  credit: string;
  image_url: string | null;
  page_url: string;
};

// Days to show, as YYYY-MM-DD. A missing bound means the whole archive.
export type ApodRange = {
  start_date?: string;
  end_date?: string;
};

// Up to 8 entries, newest first. next_end_date points to the next batch.
export type ApodBatch = {
  entries: ApodEntry[];
  next_end_date: string | null;
};
