import type { Request, Response } from "express";
import type { AuthenticateUseCase, LoginUseCase, LogoutUseCase } from "../../use-cases";
import { SESSION_COOKIE, sessionCookieMaxAge, sessionCookieOptions } from "./sessionCookie";
import { toUserResponse } from "./userResponse";

export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly logoutUseCase: LogoutUseCase,
    private readonly authenticateUseCase: AuthenticateUseCase,
  ) {}

  // POST /sessions : connexion, l'ID de session est stocké dans un cookie
  login = async (req: Request, res: Response) => {
    const session = await this.loginUseCase.execute(req.body);
    const user = await this.authenticateUseCase.execute(session.id);
    res
      .cookie(SESSION_COOKIE, session.id, { ...sessionCookieOptions, maxAge: sessionCookieMaxAge })
      .status(201)
      .json(toUserResponse(user));
  };

  // DELETE /sessions/current : déconnexion
  logout = async (req: Request, res: Response) => {
    await this.logoutUseCase.execute(req.cookies?.[SESSION_COOKIE]);
    res.clearCookie(SESSION_COOKIE, sessionCookieOptions).status(204).end();
  };
}
