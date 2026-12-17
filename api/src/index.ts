import "reflect-metadata";
import express from "express";
import cookieParser from "cookie-parser";
import { AppDataSource } from "./datasource";
import { AdRepository } from "./infrastructure/typeorm/AdRepository";
import { UserRepository } from "./infrastructure/typeorm/UserRepository";
import { SessionRepository } from "./infrastructure/typeorm/SessionRepository";
import { AdController } from "./infrastructure/express/AdController";
import { UserController } from "./infrastructure/express/UserController";
import { AuthController } from "./infrastructure/express/AuthController";
import { requireAuth } from "./infrastructure/express/requireAuth";
import { createRouter } from "./infrastructure/express/routes";
import { errorHandler } from "./infrastructure/express/errorHandler";
import { Argon2PasswordHasher } from "./infrastructure/security/Argon2PasswordHasher";
import { ZodValidator } from "./infrastructure/validation/ZodValidator";
import { createAdSchema, createUserSchema, loginSchema } from "./infrastructure/validation/schemas";
import {
  AuthenticateUseCase,
  CreateAdUseCase,
  CreateUserUseCase,
  ListAdsUseCase,
  ListUsersUseCase,
  LoginUseCase,
  LogoutUseCase,
} from "./use-cases";

// Point d'assemblage (composition root) : seul endroit où les couches sont reliées.
async function main() {
  await AppDataSource.initialize();
  console.log("BDD connectée");

  // Infrastructure
  const adRepository = new AdRepository(AppDataSource);
  const userRepository = new UserRepository(AppDataSource);
  const sessionRepository = new SessionRepository(AppDataSource);
  const passwordHasher = new Argon2PasswordHasher();

  // Use cases
  const authenticateUseCase = new AuthenticateUseCase(sessionRepository, userRepository);

  // Adaptateurs
  const adController = new AdController(
    new CreateAdUseCase(adRepository, new ZodValidator(createAdSchema)),
    new ListAdsUseCase(adRepository),
  );
  const userController = new UserController(
    new CreateUserUseCase(userRepository, new ZodValidator(createUserSchema), passwordHasher),
    new ListUsersUseCase(userRepository),
  );
  const authController = new AuthController(
    new LoginUseCase(userRepository, sessionRepository, new ZodValidator(loginSchema), passwordHasher),
    new LogoutUseCase(sessionRepository),
    authenticateUseCase,
  );

  // HTTP
  const app = express();
  app.use(express.json());
  app.use(cookieParser());
  app.use("/uploads", express.static("uploads"));
  app.use(
    createRouter({ adController, userController, authController }, requireAuth(authenticateUseCase)),
  );
  app.use(errorHandler);

  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`Serveur sur http://localhost:${port}`));
}

main().catch((err) => {
  console.error("Échec du démarrage :", err);
  process.exit(1);
});
