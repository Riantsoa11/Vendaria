import { Ad } from "../entities";
import type { IAdRepository, IUseCase, IValidator } from "../interfaces";

export interface CreateAdInput {
  title: string;
  description: string;
  price: number;
  photo?: string;
}

export class CreateAdUseCase implements IUseCase<unknown, Ad> {
  // Repository et validateur (couche externe) sont injectés
  constructor(
    private readonly adRepository: IAdRepository,
    private readonly validator: IValidator<CreateAdInput>,
  ) {}

  async execute(input: unknown): Promise<Ad> {
    const data = await this.validator.validate(input); // lève une ValidationError si invalide
    return this.adRepository.save(new Ad(data));
  }
}
