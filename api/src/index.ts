import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./datasource";
import { AdRepository } from "./infrastructure/typeorm/AdRepository";
import { UserRepository } from "./infrastructure/typeorm/UserRepository";
import { AdController } from "./infrastructure/express/AdController";
import { UserController } from "./infrastructure/express/UserController";
import { createRouter } from "./infrastructure/express/routes";
import { errorHandler } from "./infrastructure/express/errorHandler";
import { Argon2PasswordHasher } from "./infrastructure/security/Argon2PasswordHasher";
import { ZodValidator } from "./infrastructure/validation/ZodValidator";
import { createAdSchema, createUserSchema } from "./infrastructure/validation/schemas";
import {
  CreateAdUseCase,
  CreateUserUseCase,
  ListAdsUseCase,
  ListUsersUseCase,
} from "./use-cases";

// Point d'assemblage (composition root) : seul endroit où les couches sont reliées.
async function main() {
  await AppDataSource.initialize();
  console.log("BDD connectée");

  // Infrastructure
  const adRepository = new AdRepository(AppDataSource);
  const userRepository = new UserRepository(AppDataSource);

  // Use cases
  const adController = new AdController(
    new CreateAdUseCase(adRepository, new ZodValidator(createAdSchema)),
    new ListAdsUseCase(adRepository),
  );
  const userController = new UserController(
    new CreateUserUseCase(
      userRepository,
      new ZodValidator(createUserSchema),
      new Argon2PasswordHasher(),
    ),
    new ListUsersUseCase(userRepository),
  );

  // HTTP
  const app = express();
  app.use(express.json());
  app.use("/uploads", express.static("uploads"));
  app.use(createRouter(adController, userController));
  app.use(errorHandler);

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`Serveur sur http://localhost:${port}`));
}

main().catch((err) => {
  console.error("Échec du démarrage :", err);
  process.exit(1);
});
