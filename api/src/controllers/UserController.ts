import { Request, Response } from "express";
import { AppDataSource } from "../datasource";
import { User } from "../entities/User";

export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body ?? {};

  if (!name || !email) {
    return res.status(400).json({ error: "name et email sont obligatoires" });
  }

  try {
    const repo = AppDataSource.getRepository(User);
    const user = repo.create({ name, email });
    await repo.save(user);
    return res.status(201).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Impossible de créer l'utilisateur" });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const repo = AppDataSource.getRepository(User);
    const users = await repo.find({ order: { id: "ASC" } });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Impossible de récupérer les utilisateurs" });
  }
};
