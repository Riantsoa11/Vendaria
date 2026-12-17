// Port de validation : renvoie les données typées ou lève une ValidationError.
export interface IValidator<Output> {
  validate(input: unknown): Promise<Output>;
}
