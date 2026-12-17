import { Ad } from "../entities/Ad";

export type CreateAdInput = {
  title: string;
  description: string;
  price: number;
  photo?: string;
};

export interface IAdRepository {
  create(input: CreateAdInput): Promise<Ad>;
  findAll(): Promise<Ad[]>;
}
