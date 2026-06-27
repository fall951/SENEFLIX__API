import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './bookings.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
  ) {}

  async create(userId: number, movieId: number, seats: string[], totalPrice: number): Promise<Booking> {
    const booking = this.bookingsRepository.create({
      user: { id: userId },
      movie: { id: movieId },
      seats,
      totalPrice,
    });
    return this.bookingsRepository.save(booking);
  }

  async findMyBookings(userId: number): Promise<Booking[]> {
    return this.bookingsRepository.find({
      where: { user: { id: userId } },
      relations: { movie: true, user: true },
    });
  }

  async delete(id: number): Promise<void> {
    await this.bookingsRepository.delete(id);
  }
}