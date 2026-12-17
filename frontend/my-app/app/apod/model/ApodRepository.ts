import { BackendRepository } from "../../model/BackendRepository";
import type { ApodBatch, ApodRange } from "./Apod";

// Singleton: the single access point to APOD entries served by the backend.
export class ApodRepository extends BackendRepository {
  private static instance: ApodRepository | undefined;

  private constructor() {
    super();
  }

  static getInstance(): ApodRepository {
    ApodRepository.instance ??= new ApodRepository();
    return ApodRepository.instance;
  }

  async findBatch(range: ApodRange): Promise<ApodBatch> {
    return this.parse(await this.request("/apod", range, { next: { revalidate: 3600 } }));
  }
}
