import "reflect-metadata";
import { DataSource } from "typeorm";
import { TypeormAdEntity } from "./infrastructure/typeorm/entities/TypeormAdEntity";
import { TypeormUserEntity } from "./infrastructure/typeorm/entities/TypeormUserEntity";
import { TypeormSessionEntity } from "./infrastructure/typeorm/entities/TypeormSessionEntity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST ?? "localhost",
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME ?? "vendaria",
  password: process.env.DB_PASSWORD ?? "vendaria",
  database: process.env.DB_NAME ?? "vendaria",
  entities: [TypeormUserEntity, TypeormAdEntity, TypeormSessionEntity],
  synchronize: true,
  logging: true, // affiche les requêtes SQL dans le terminal
});
