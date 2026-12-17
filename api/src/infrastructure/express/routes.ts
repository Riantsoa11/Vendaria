import { Router, type RequestHandler } from "express";
import type { AdController } from "./AdController";
import type { AuthController } from "./AuthController";
import type { UserController } from "./UserController";
import { upload } from "./upload";

interface Controllers {
  adController: AdController;
  userController: UserController;
  authController: AuthController;
}

export function createRouter(
  { adController, userController, authController }: Controllers,
  auth: RequestHandler, // middleware requireAuth
): Router {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({ message: "Hello world" });
  });

  // Utilisateurs
  router.get("/users", userController.list);
  router.post("/users", userController.create);
  router.get("/users/me", auth, userController.me); // route protégée

  // Sessions (connexion / déconnexion)
  router.post("/sessions", authController.login);
  router.delete("/sessions/current", authController.logout);

  // Annonces
  router.get("/ads", adController.list);
  router.post("/ads", upload.single("photo"), adController.create);

  return router;
}
