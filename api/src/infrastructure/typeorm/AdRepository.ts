import { DataSource, Repository } from "typeorm";
import { Ad } from "../../entities/Ad";
import { IAdRepository, CreateAdInput } from "../../interfaces/IAdRepository";

export class AdRepository implements IAdRepository {
  private repo: Repository<Ad>;

  constructor(dataSource: DataSource) {
    this.repo = dataSource.getRepository(Ad);
  }

  async create(input: CreateAdInput): Promise<Ad> {
    return this.repo.save(input);
  }

  async findAll(): Promise<Ad[]> {
    return this.repo.find();
  }
}
