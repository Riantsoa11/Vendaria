import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

// Modèle de persistance (table "ad"), distinct de l'entité métier Ad.
@Entity("ad")
export class TypeormAdEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column("text")
  description!: string;

  @Column("float")
  price!: number;

  @Column({ type: "varchar", nullable: true })
  photo!: string | null;

  @CreateDateColumn()
  createdAt!: Date;
}
