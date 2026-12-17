import { randomUUID } from "crypto";
import type { DataSource, Repository } from "typeorm";
import { Session } from "../../entities";
import type { ISessionRepository } from "../../interfaces";
import { TypeormSessionEntity } from "./entities/TypeormSessionEntity";

export class SessionRepository implements ISessionRepository {
  private readonly repo: Repository<TypeormSessionEntity>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(TypeormSessionEntity);
  }

  async save(session: Session): Promise<Session> {
    const saved = await this.repo.save(this.repo.create({
      id: session.id ?? randomUUID(), // UUID v4 cryptographiquement aléatoire
      userId: session.userId,
      expiresAt: session.expiresAt,
    }));
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Session | null> {
    // Un ID qui n'est pas un UUID ferait planter PostgreSQL : on le rejette avant.
    if (!UUID_REGEX.test(id)) return null;
    const row = await this.repo.findOne({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async delete(id: string): Promise<void> {
    if (!UUID_REGEX.test(id)) return;
    await this.repo.delete({ id });
  }

  private toDomain(row: TypeormSessionEntity): Session {
    return new Session({ id: row.id, userId: row.userId, expiresAt: row.expiresAt });
  }
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
