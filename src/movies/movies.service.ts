import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './movie.entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) {}

  findAll(): Promise<Movie[]> {
    return this.moviesRepository.find();
  }

  findOne(id: number): Promise<Movie | null> {
    return this.moviesRepository.findOneBy({ id });
  }

  create(movie: Partial<Movie>): Promise<Movie> {
    const newMovie = this.moviesRepository.create(movie);
    return this.moviesRepository.save(newMovie);
  }

  async update(id: number, movie: Partial<Movie>): Promise<Movie | null> {
    await this.moviesRepository.update(id, movie);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.moviesRepository.delete(id);
  }
}
