import { Body, Controller, Delete, Get, Param, Post, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtGuard } from '../auth/jwt/jwt.guard';

@Controller('bookings')
@UseGuards(JwtGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Request() req, @Body() body: { movieId: number; seats: string[]; totalPrice: number }) {
    return this.bookingsService.create(req.user.id, body.movieId, body.seats, body.totalPrice);
  }

  @Get('my')
  findMyBookings(@Request() req) {
    return this.bookingsService.findMyBookings(req.user.id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.bookingsService.delete(+id);
  }
}