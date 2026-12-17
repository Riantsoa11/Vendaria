import type { NextFunction, Request, Response } from "express";
import { MulterError } from "multer";
import { ConflictError, UnauthorizedError, ValidationError } from "../../errors";

// Traduit les erreurs métier en codes HTTP, en un seul endroit.
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ValidationError) {
    res.status(400).json({ message: err.message, errors: err.errors });
    return;
  }
  if (err instanceof UnauthorizedError) {
    res.status(401).json({ message: err.message });
    return;
  }
  if (err instanceof ConflictError) {
    res.status(409).json({ message: err.message });
    return;
  }
  if (err instanceof MulterError) {
    res.status(400).json({ message: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Erreur interne du serveur" });
}
