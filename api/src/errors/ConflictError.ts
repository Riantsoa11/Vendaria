import { DomainError } from "./DomainError";

// La ressource existe déjà (ex. email déjà utilisé).
export class ConflictError extends DomainError {}
