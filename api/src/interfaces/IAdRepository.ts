import type { Ad } from "../entities";

// Port : le domaine définit ce dont il a besoin, l'infrastructure l'implémente.
export interface IAdRepository {
  save(ad: Ad): Promise<Ad>;
  findAll(): Promise<Ad[]>;
}
