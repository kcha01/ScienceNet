const BACKEND_URL = "http://127.0.0.1:8000";

export type BackendOptions = RequestInit & { next?: { revalidate: number } };

// Shared access to the backend for every repository.
export abstract class BackendRepository {
  protected request(
    path: string,
    params: Record<string, string> = {},
    options?: BackendOptions,
  ): Promise<Response> {
    const url = new URL(path, BACKEND_URL);
    url.search = new URLSearchParams(params).toString();
    return fetch(url, options);
  }

  protected async parse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      throw new Error(`Backend responded with status ${response.status}`);
    }
    return response.json();
  }
}
