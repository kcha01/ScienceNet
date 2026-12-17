// Shape of one article returned by the backend endpoints under /nasa/articles.
export type NasaArticle = {
  nasa_id: string;
  title: string;
  description: string | null;
  date_created: string;
  image_url: string | null;
};

// Shape of the backend search result: total NASA hits and the first page.
export type NasaSearchResult = {
  total_hits: number;
  articles: NasaArticle[];
};
