import { Request, Response } from "express";
import { AppDataSource } from "../datasource";
import { User } from "../entities/User";

const userRepository = AppDataSource.getRepository(User);

export const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;
  const user = await userRepository.save({ name, email });
  res.status(201).json(user);
};

export const getUsers = async (_req: Request, res: Response) => {
  const users = await userRepository.find();
  res.json(users);
};
