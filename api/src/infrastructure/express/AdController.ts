import { Request, Response } from "express";
import { ZodError } from "zod";
import { CreateAdUseCase } from "../../use-cases/CreateAdUseCase";
import { ListAdsUseCase } from "../../use-cases/ListAdsUseCase";

export class AdController {
  constructor(
    private createAdUseCase: CreateAdUseCase,
    private listAdsUseCase: ListAdsUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    try {
      const ad = await this.createAdUseCase.execute({
        ...req.body,
        photo: req.file?.filename,
      });
      res.status(201).json(ad);
    } catch (err) {
      if (err instanceof ZodError) {
        res.status(400).json({ errors: err.issues });
        return;
      }
      throw err;
    }
  };

  list = async (_req: Request, res: Response) => {
    const ads = await this.listAdsUseCase.execute();
    res.json(ads);
  };
}
