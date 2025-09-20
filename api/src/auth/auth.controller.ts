import { Body, Controller, Post } from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';

class LoginDto {
  @IsString()
  username!: string;

  @IsString()
  @MinLength(4)
  password!: string;
}

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Body() body: LoginDto) {
    // Stub: en siguientes pasos generaremos JWT real y validaremos contra DB
    const token = 'stub.jwt.token';
    return {
      ok: true,
      user: { username: body.username, role: 'admin' },
      token,
    };
  }
}
