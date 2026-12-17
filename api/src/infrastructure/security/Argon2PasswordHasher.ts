import argon2 from "argon2";
import type { IPasswordHasher } from "../../interfaces";

// Implémentation argon2 (argon2id) du port IPasswordHasher.
export class Argon2PasswordHasher implements IPasswordHasher {
  hash(password: string): Promise<string> {
    return argon2.hash(password, { type: argon2.argon2id });
  }

  verify(hash: string, password: string): Promise<boolean> {
    return argon2.verify(hash, password);
  }
}
