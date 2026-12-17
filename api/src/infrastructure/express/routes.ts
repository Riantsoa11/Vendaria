import { Router } from "express";
import type { AdController } from "./AdController";
import type { UserController } from "./UserController";
import { upload } from "./upload";

export function createRouter(adController: AdController, userController: UserController): Router {
  const router = Router();

  router.get("/", (_req, res) => {
    res.json({ message: "Hello world" });
  });

  router.get("/users", userController.list);
  router.post("/users", userController.create);

  router.get("/ads", adController.list);
  router.post("/ads", upload.single("photo"), adController.create);

  return router;
}
