export interface AdProps {
  id?: number;
  title: string;
  description: string;
  price: number;
  photo?: string;
  createdAt?: Date;
}

// Entité métier : aucun import d'une autre couche, aucune contrainte technique.
export class Ad {
  id?: number;
  title: string;
  description: string;
  price: number;
  photo?: string;
  createdAt?: Date;

  constructor(props: AdProps) {
    this.id = props.id;
    this.title = props.title;
    this.description = props.description;
    this.price = props.price;
    this.photo = props.photo;
    this.createdAt = props.createdAt;
  }
}
