import type { Request, Response } from "express";
import type { CreateUserUseCase, ListUsersUseCase } from "../../use-cases";

export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    const user = await this.createUserUseCase.execute(req.body);
    res.status(201).json(user);
  };

  list = async (_req: Request, res: Response) => {
    res.json(await this.listUsersUseCase.execute());
  };
}
