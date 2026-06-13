import { Controller, Get, Param, UseGuards } from '@nestjs/common';

import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Get('username/:username')
  @UseGuards(JwtAuthGuard)
  findByUsername(@Param('username') username: string) {
    return this.usersService.findByUsername(username);
  }
}
