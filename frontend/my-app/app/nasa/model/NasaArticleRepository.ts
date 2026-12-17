import type { NasaArticle, NasaSearchResult } from "./NasaArticle";

const BACKEND_URL = "http://127.0.0.1:8000";

// Singleton: the single access point to NASA articles served by the backend.
export class NasaArticleRepository {
  private static instance: NasaArticleRepository | undefined;

  private constructor() {}

  static getInstance(): NasaArticleRepository {
    NasaArticleRepository.instance ??= new NasaArticleRepository();
    return NasaArticleRepository.instance;
  }

  async search(query: string, options?: RequestInit & { next?: { revalidate: number } }): Promise<NasaSearchResult> {
    const url = new URL("/nasa/articles", BACKEND_URL);
    url.searchParams.set("q", query);
    return this.parse(await fetch(url, options));
  }

  // Resolves to null when the backend does not know the article.
  async findById(nasaId: string): Promise<NasaArticle | null> {
    const url = new URL(
      `/nasa/articles/${encodeURIComponent(nasaId)}`,
      BACKEND_URL,
    );
    const response = await fetch(url);
    return response.status === 404 ? null : this.parse(response);
  }

  private async parse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(`Backend responded with status ${response.status}`);
    }
    return response.json();
  }
}
