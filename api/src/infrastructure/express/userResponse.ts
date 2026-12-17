import type { User } from "../../entities";

// Ce qui est renvoyé au client : jamais le hash du mot de passe.
export function toUserResponse(user: User) {
  return { id: user.id, name: user.name, email: user.email };
}
