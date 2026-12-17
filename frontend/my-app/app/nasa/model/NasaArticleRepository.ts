import { BackendRepository, type BackendOptions } from "../../model/BackendRepository";
import type { NasaArticle, NasaSearchResult } from "./NasaArticle";

// Singleton: the single access point to NASA articles served by the backend.
export class NasaArticleRepository extends BackendRepository {
  private static instance: NasaArticleRepository | undefined;

  private constructor() {
    super();
  }

  static getInstance(): NasaArticleRepository {
    NasaArticleRepository.instance ??= new NasaArticleRepository();
    return NasaArticleRepository.instance;
  }

  async search(query: string, options?: BackendOptions): Promise<NasaSearchResult> {
    return this.parse(await this.request("/nasa/articles", { q: query }, options));
  }

  // Resolves to null when the backend does not know the article.
  async findById(nasaId: string): Promise<NasaArticle | null> {
    const response = await this.request(`/nasa/articles/${encodeURIComponent(nasaId)}`);
    return response.status === 404 ? null : this.parse(response);
  }
}
