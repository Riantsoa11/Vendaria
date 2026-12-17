import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./datasource";
import { createUser, getUsers } from "./controllers/UserController";
import { AdRepository } from "./infrastructure/typeorm/AdRepository";
import { CreateAdUseCase } from "./use-cases/CreateAdUseCase";
import { ListAdsUseCase } from "./use-cases/ListAdsUseCase";
import { AdController } from "./infrastructure/express/AdController";
import { upload } from "./infrastructure/express/upload";

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.get("/", (_req, res) => res.json({ message: "Hello world" }));
app.get("/users", getUsers);
app.post("/users", createUser);

AppDataSource.initialize().then(() => {
  console.log("BDD connectée");

  const adRepository = new AdRepository(AppDataSource);
  const createAdUseCase = new CreateAdUseCase(adRepository);
  const listAdsUseCase = new ListAdsUseCase(adRepository);
  const adController = new AdController(createAdUseCase, listAdsUseCase);

  app.post("/ads", upload.single("photo"), adController.create);
  app.get("/ads", adController.list);

  app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));
});
