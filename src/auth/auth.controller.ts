import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authservice: AuthService) {}

  @Post('register')
  register(@Body() body: { firstname: string; lastname: string; email: string; password: string }) {
    return this.authservice.register(body.firstname, body.lastname, body.email, body.password);
  }

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authservice.login(body.email, body.password);
  }
}