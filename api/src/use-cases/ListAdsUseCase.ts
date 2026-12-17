import type { Ad } from "../entities";
import type { IAdRepository, IUseCase } from "../interfaces";

export class ListAdsUseCase implements IUseCase<void, Ad[]> {
  constructor(private readonly adRepository: IAdRepository) {}

  async execute(): Promise<Ad[]> {
    return this.adRepository.findAll();
  }
}
