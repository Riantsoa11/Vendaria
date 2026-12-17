export interface UserProps {
  id?: number;
  name: string;
  email: string;
  passwordHash: string;
}

// Entité métier : aucun import d'une autre couche, aucune contrainte technique.
export class User {
  id?: number;
  name: string;
  email: string;
  passwordHash: string;

  constructor(props: UserProps) {
    this.id = props.id;
    this.name = props.name;
    this.email = props.email;
    this.passwordHash = props.passwordHash;
  }
}
