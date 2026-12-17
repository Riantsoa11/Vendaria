import { z } from "zod";
import { Ad } from "../entities/Ad";
import { IAdRepository, CreateAdInput } from "../interfaces/IAdRepository";

const createAdSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(1),
  price: z.coerce.number().positive(),
  photo: z.string().optional(),
});

export class CreateAdUseCase {
  constructor(private adRepository: IAdRepository) {}

  async execute(input: unknown): Promise<Ad> {
    const validated: CreateAdInput = createAdSchema.parse(input);
    return this.adRepository.create(validated);
  }
}
