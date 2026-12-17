import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entities/User";
import { Ad } from "./entities/Ad";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "vendaria",
  password: "vendaria",
  database: "vendaria",
  entities: [User, Ad],
  synchronize: true, 
  logging: true,
});
