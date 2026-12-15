import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";

// Mêmes identifiants que le conteneur Docker "vendaria-db"
export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "vendaria",
  password: "vendaria",
  database: "vendaria",
  entities: [User],
  synchronize: true, // crée/met à jour les tables automatiquement (dev uniquement)
  logging: false,
});
