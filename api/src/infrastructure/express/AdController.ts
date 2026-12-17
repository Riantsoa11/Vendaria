import type { Request, Response } from "express";
import type { CreateAdUseCase, ListAdsUseCase } from "../../use-cases";

// Adaptateur HTTP : transmet la requête au use case, qui la valide.
export class AdController {
  constructor(
    private readonly createAdUseCase: CreateAdUseCase,
    private readonly listAdsUseCase: ListAdsUseCase,
  ) {}

  create = async (req: Request, res: Response) => {
    const ad = await this.createAdUseCase.execute({ ...req.body, photo: req.file?.filename });
    res.status(201).json(ad);
  };

  list = async (_req: Request, res: Response) => {
    res.json(await this.listAdsUseCase.execute());
  };
}
