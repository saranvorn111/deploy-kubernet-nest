import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProxyService } from './proxy.service';

@Controller()
export class ProxyController {
  constructor(private readonly proxyService: ProxyService) {}

  @Post('auth/register')
  register(@Body() body: any) {
    return this.proxyService.request(
      'POST',
      `${process.env.AUTH_SERVICE_URL}/auth/register`,
      body,
    );
  }

  @Post('auth/login')
  login(@Body() body: any) {
    return this.proxyService.request(
      'POST',
      `${process.env.AUTH_SERVICE_URL}/auth/login`,
      body,
    );
  }

  @Get('students')
  @UseGuards(JwtAuthGuard)
  findAllStudents(
    @Headers('authorization')
    auth: string,
  ) {
    return this.proxyService.request(
      'GET',
      `${process.env.STUDENT_SERVICE_URL}/api/students`,
      null,
      {
        Authorization: auth,
      },
    );
  }

  @Get('teachers')
  @UseGuards(JwtAuthGuard)
  findAllTeacher(
    @Headers('authorization')
    auth: string,
  ) {
    return this.proxyService.request(
      'GET',
      `${process.env.TEACHER_SERVICE_URL}/api/teachers`,
      null,
      {
        Authorization: auth,
      },
    );
  }
}
