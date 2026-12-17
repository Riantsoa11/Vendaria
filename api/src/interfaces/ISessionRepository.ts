import type { Session } from "../entities";

export interface ISessionRepository {
  save(session: Session): Promise<Session>; // attribue un UUID aléatoire
  findById(id: string): Promise<Session | null>;
  delete(id: string): Promise<void>;
}
