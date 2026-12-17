// Erreur de base du domaine : ne dépend d'aucun framework.
export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}
