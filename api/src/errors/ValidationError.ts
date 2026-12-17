import { DomainError } from "./DomainError";

// Une règle métier n'est pas respectée (ex. prix négatif).
export class ValidationError extends DomainError {
  constructor(public readonly errors: string[]) {
    super("Données invalides");
  }
}
