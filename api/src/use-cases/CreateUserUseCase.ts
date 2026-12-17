import { User } from "../entities";
import { ConflictError } from "../errors";
import type { IUserRepository, IUseCase, IValidator } from "../interfaces";

export interface CreateUserInput {
  name: string;
  email: string;
}

export class CreateUserUseCase implements IUseCase<unknown, User> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly validator: IValidator<CreateUserInput>,
  ) {}

  async execute(input: unknown): Promise<User> {
    const data = await this.validator.validate(input);

    // Règle métier : un email ne peut être utilisé qu'une seule fois.
    if (await this.userRepository.findByEmail(data.email)) {
      throw new ConflictError("Cet email est déjà utilisé");
    }

    return this.userRepository.save(new User(data));
  }
}
