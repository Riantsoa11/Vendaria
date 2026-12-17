import { User } from "../entities";
import { ConflictError } from "../errors";
import type { IPasswordHasher, IUserRepository, IUseCase, IValidator } from "../interfaces";

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
}

export class CreateUserUseCase implements IUseCase<unknown, User> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly validator: IValidator<CreateUserInput>,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(input: unknown): Promise<User> {
    const { name, email, password } = await this.validator.validate(input);

    // Règle métier : un email ne peut être utilisé qu'une seule fois.
    if (await this.userRepository.findByEmail(email)) {
      throw new ConflictError("Cet email est déjà utilisé");
    }

    // Le mot de passe en clair n'est jamais stocké.
    const passwordHash = await this.passwordHasher.hash(password);
    return this.userRepository.save(new User({ name, email, passwordHash }));
  }
}
