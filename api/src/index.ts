import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./datasource";
import { createUser, getUsers } from "./controllers/UserController";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello world" });
});

app.get("/users", getUsers);
app.post("/users", createUser);

AppDataSource.initialize()
  .then(() => {
    console.log("BDD connectée");
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error(err));