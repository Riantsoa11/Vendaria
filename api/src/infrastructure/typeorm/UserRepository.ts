import type { DataSource, Repository } from "typeorm";
import { User } from "../../entities";
import type { IUserRepository } from "../../interfaces";
import { TypeormUserEntity } from "./entities/TypeormUserEntity";

export class UserRepository implements IUserRepository {
  private readonly repo: Repository<TypeormUserEntity>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(TypeormUserEntity);
  }

  async save(user: User): Promise<User> {
    const saved = await this.repo.save(this.repo.create({
      id: user.id,
      name: user.name,
      email: user.email,
      passwordHash: user.passwordHash,
    }));
    return this.toDomain(saved);
  }

  async findAll(): Promise<User[]> {
    const rows = await this.repo.find();
    return rows.map((row) => this.toDomain(row));
  }

  async findById(id: number): Promise<User | null> {
    const row = await this.repo.findOne({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.repo.findOne({ where: { email } });
    return row ? this.toDomain(row) : null;
  }

  private toDomain(row: TypeormUserEntity): User {
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      passwordHash: row.passwordHash ?? "",
    });
  }
}
