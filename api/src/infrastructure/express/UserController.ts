import type { Request, Response } from "express";
import type { User } from "../../entities";
import type { CreateUserUseCase, ListUsersUseCase } from "../../use-cases";

// Ce qui est renvoyé au client : jamais le hash du mot de passe.
function toResponse(user: User) {
  return { id: user.id, name: user.name, email: user.email };
}

export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    const user = await this.createUserUseCase.execute(req.body);
    res.status(201).json(toResponse(user));
  };

  list = async (_req: Request, res: Response) => {
    const users = await this.listUsersUseCase.execute();
    res.json(users.map(toResponse));
  };
}
