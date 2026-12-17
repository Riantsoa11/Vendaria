import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

// Modèle de persistance (table "user"), distinct de l'entité métier User.
@Entity("user")
export class TypeormUserEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;
}
