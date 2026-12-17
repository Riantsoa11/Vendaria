import { Session } from "../entities";
import { UnauthorizedError } from "../errors";
import type {
  IPasswordHasher,
  ISessionRepository,
  IUserRepository,
  IUseCase,
  IValidator,
} from "../interfaces";

export interface LoginInput {
  email: string;
  password: string;
}

export const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000; // 7 jours

export class LoginUseCase implements IUseCase<unknown, Session> {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly sessionRepository: ISessionRepository,
    private readonly validator: IValidator<LoginInput>,
    private readonly passwordHasher: IPasswordHasher,
  ) {}

  async execute(input: unknown): Promise<Session> {
    const { email, password } = await this.validator.validate(input);

    const user = await this.userRepository.findByEmail(email);
    const isValid =
      !!user && !!user.passwordHash && (await this.passwordHasher.verify(user.passwordHash, password));

    // Même message que l'email existe ou non : on ne révèle pas quels comptes existent.
    if (!user || !isValid) throw new UnauthorizedError("Email ou mot de passe incorrect");

    return this.sessionRepository.save(
      new Session({ userId: user.id!, expiresAt: new Date(Date.now() + SESSION_DURATION_MS) }),
    );
  }
}
