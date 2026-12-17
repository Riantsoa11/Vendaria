import type { ZodType } from "zod";
import { ValidationError } from "../../errors";
import type { IValidator } from "../../interfaces";

// Implémentation Zod du port IValidator.
export class ZodValidator<Output> implements IValidator<Output> {
  constructor(private readonly schema: ZodType<Output>) {}

  async validate(input: unknown): Promise<Output> {
    const result = this.schema.safeParse(input);
    if (!result.success) {
      throw new ValidationError(
        result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`),
      );
    }
    return result.data;
  }
}
