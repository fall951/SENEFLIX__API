import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  duration: string;

  @Column()
  genre: string;

  @Column()
  director: string;

  @Column('text')
  description: string;

  @Column()
  poster: string;

  @Column('decimal', { precision: 2, scale: 1 })
  rating: number;
}