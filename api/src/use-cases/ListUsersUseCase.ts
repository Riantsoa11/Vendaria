import type { User } from "../entities";
import type { IUserRepository, IUseCase } from "../interfaces";

export class ListUsersUseCase implements IUseCase<void, User[]> {
  constructor(private readonly userRepository: IUserRepository) {}

  async execute(): Promise<User[]> {
    return this.userRepository.findAll();
  }
}
