import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";
import { TypeormUserEntity } from "./TypeormUserEntity";

// Modèle de persistance (table "session").
@Entity("session")
export class TypeormSessionEntity {
  @PrimaryColumn("uuid")
  id!: string;

  @Index()
  @Column()
  userId!: number;

  // Si l'utilisateur est supprimé, ses sessions le sont aussi.
  @ManyToOne(() => TypeormUserEntity, { onDelete: "CASCADE" })
  @JoinColumn({ name: "userId" })
  user!: TypeormUserEntity;

  @Column({ type: "timestamptz" })
  expiresAt!: Date;
}
