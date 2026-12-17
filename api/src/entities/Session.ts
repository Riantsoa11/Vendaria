export interface SessionProps {
  id?: string; // UUID, attribué à l'enregistrement
  userId: number;
  expiresAt: Date;
}

// Entité métier : une session ouverte par un utilisateur connecté.
export class Session {
  id?: string;
  userId: number;
  expiresAt: Date;

  constructor(props: SessionProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.expiresAt = props.expiresAt;
  }

  isExpired(now: Date = new Date()): boolean {
    return this.expiresAt.getTime() <= now.getTime();
  }
}
