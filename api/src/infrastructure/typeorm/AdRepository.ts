import type { DataSource, Repository } from "typeorm";
import { Ad } from "../../entities";
import type { IAdRepository } from "../../interfaces";
import { TypeormAdEntity } from "./entities/TypeormAdEntity";

export class AdRepository implements IAdRepository {
  private readonly repo: Repository<TypeormAdEntity>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(TypeormAdEntity);
  }

  async save(ad: Ad): Promise<Ad> {
    const saved = await this.repo.save(this.repo.create({
      id: ad.id,
      title: ad.title,
      description: ad.description,
      price: ad.price,
      photo: ad.photo ?? null,
    }));
    return this.toDomain(saved);
  }

  async findAll(): Promise<Ad[]> {
    const rows = await this.repo.find({ order: { createdAt: "DESC" } });
    return rows.map((row) => this.toDomain(row));
  }

  // Conversion BDD -> domaine : le reste de l'app ne voit jamais TypeORM.
  private toDomain(row: TypeormAdEntity): Ad {
    return new Ad({
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      photo: row.photo ?? undefined,
      createdAt: row.createdAt,
    });
  }
}
