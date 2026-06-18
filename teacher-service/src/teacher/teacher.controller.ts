import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { TeachersService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('teachers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  @Roles('admin')
  create(@Body() dto: CreateTeacherDto) {
    return this.teachersService.create(dto);
  }

  @Get()
  @Roles('teacher', 'admin')
  findAll() {
    return this.teachersService.findAll();
  }

  @Get(':id')
  @Roles('teacher', 'admin')
  findById(@Param('id') id: string) {
    return this.teachersService.findById(id);
  }

  @Delete(':id')
  @Roles('admin')
  delete(@Param('id') id: string) {
    return this.teachersService.delete(id);
  }
}
