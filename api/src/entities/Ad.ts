import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Ad {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column("text")
  description!: string;

  @Column("float")
  price!: number;

  @Column({ nullable: true })
  photo?: string;

  @CreateDateColumn()
  createdAt!: Date;
}
