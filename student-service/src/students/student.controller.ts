import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { StudentsService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';

import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('students')
@UseGuards(JwtAuthGuard, RolesGuard)
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @Roles('teacher')
  create(@Body() dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }

  @Get()
  @Roles('student', 'teacher')
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  @Roles('student', 'teacher', 'admin')
  findById(@Param('id') id: string) {
    return this.studentsService.findById(id);
  }

  @Delete(':id')
  @Roles('admin')
  delete(@Param('id') id: string) {
    return this.studentsService.delete(id);
  }
}
