import type { User } from "../entities";
import { UnauthorizedError } from "../errors";
import type { ISessionRepository, IUserRepository, IUseCase } from "../interfaces";

// Retrouve l'utilisateur connecté à partir de l'ID de session.
export class AuthenticateUseCase implements IUseCase<string | undefined, User> {
  constructor(
    private readonly sessionRepository: ISessionRepository,
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(sessionId: string | undefined): Promise<User> {
    if (!sessionId) throw new UnauthorizedError("Vous devez être connecté");

    const session = await this.sessionRepository.findById(sessionId);
    if (!session) throw new UnauthorizedError("Session invalide");

    if (session.isExpired()) {
      await this.sessionRepository.delete(sessionId);
      throw new UnauthorizedError("Session expirée");
    }

    const user = await this.userRepository.findById(session.userId);
    if (!user) throw new UnauthorizedError("Session invalide");
    return user;
  }
}
