import type { NextFunction, Request, Response } from "express";
import type { AuthenticateUseCase } from "../../use-cases";
import { SESSION_COOKIE } from "./sessionCookie";

// Middleware à placer devant toute route réservée aux personnes connectées.
export function requireAuth(authenticateUseCase: AuthenticateUseCase) {
  return async (req: Request, res: Response, next: NextFunction) => {
    res.locals.user = await authenticateUseCase.execute(req.cookies?.[SESSION_COOKIE]);
    next();
  };
}
