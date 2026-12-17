import type { ISessionRepository, IUseCase } from "../interfaces";

export class LogoutUseCase implements IUseCase<string | undefined, void> {
  constructor(private readonly sessionRepository: ISessionRepository) {}

  async execute(sessionId: string | undefined): Promise<void> {
    if (sessionId) await this.sessionRepository.delete(sessionId);
  }
}
