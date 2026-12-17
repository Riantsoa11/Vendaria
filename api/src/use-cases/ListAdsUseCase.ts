import { Ad } from "../entities/Ad";
import { IAdRepository } from "../interfaces/IAdRepository";

export class ListAdsUseCase {
  constructor(private adRepository: IAdRepository) {}

  async execute(): Promise<Ad[]> {
    return this.adRepository.findAll();
  }
}
