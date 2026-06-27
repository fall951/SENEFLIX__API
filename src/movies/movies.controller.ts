import { Body, Controller, Get, Post, Put, Delete, Param, UseGuards } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { Movie } from './movie.entity';
import { JwtGuard } from '../auth/jwt/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../auth/users.entity';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesservice: MoviesService) {}

  @Get()
  findAll(): Promise<Movie[]> {
    return this.moviesservice.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Movie | null> {
    return this.moviesservice.findOne(+id);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Post()
  create(@Body() movie: Partial<Movie>): Promise<Movie> {
    return this.moviesservice.create(movie);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put(':id')
  update(@Param('id') id: string, @Body() movie: Partial<Movie>): Promise<Movie | null> {
    return this.moviesservice.update(+id, movie);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.moviesservice.delete(+id);
  }
}