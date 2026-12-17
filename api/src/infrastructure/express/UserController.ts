import type { Request, Response } from "express";
import type { CreateUserUseCase, ListUsersUseCase } from "../../use-cases";
import { toUserResponse } from "./userResponse";

export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    const user = await this.createUserUseCase.execute(req.body);
    res.status(201).json(toUserResponse(user));
  };

  list = async (_req: Request, res: Response) => {
    const users = await this.listUsersUseCase.execute();
    res.json(users.map(toUserResponse));
  };

  // Route protégée : l'utilisateur a été placé dans res.locals par requireAuth
  me = async (_req: Request, res: Response) => {
    res.json(toUserResponse(res.locals.user));
  };
}
