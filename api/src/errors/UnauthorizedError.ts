import { DomainError } from "./DomainError";

// Utilisateur non connecté, session invalide ou identifiants incorrects.
export class UnauthorizedError extends DomainError {}
