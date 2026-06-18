import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    const user = await this.userService.findByUsername(username);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.password !== password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      username: user.username,
      role: user.role,
    };

    const accessToken = this.jwtService.sign(payload);

    return {
      access_token: accessToken,
      user: {
        username: user.username,
        role: user.role,
      },
    };
  }
  async register(createUserDto: Parameters<UsersService['createUser']>[0]) {
    const user = await this.userService.createUser(createUserDto);
    return {
      success: true,
      message: 'User registered successfully',
      data: {
        username: user.username,
        password: user.password,
        role: user.role,
      },
    };
  }
}
