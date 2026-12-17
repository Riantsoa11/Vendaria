// Port de hachage : le domaine ne sait pas quel algorithme est utilisé.
export interface IPasswordHasher {
  hash(password: string): Promise<string>;
  verify(hash: string, password: string): Promise<boolean>;
}
