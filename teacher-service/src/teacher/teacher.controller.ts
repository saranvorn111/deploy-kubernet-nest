import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { TeachersService } from './teacher.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { Roles } from 'src/auth/roles.decorator';

@Controller('teachers')
@UseGuards(JwtAuthGuard)
export class TeachersController {
  constructor(private readonly teacherService: TeachersService) {}

  @Post()
  @Roles('teacher')
  create(@Body() dto: CreateTeacherDto) {
    return this.teacherService.create(dto);
  }

  @Get()
  @Roles('teacher')
  findAll() {
    return this.teacherService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.teacherService.findById(id);
  }

  //   @Patch(':id')
  //   update(@Param('id') id: string, @Body() dto: UpdateStudentDto) {
  //     return this.studentsService.update(id, dto);
  //   }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.teacherService.delete(id);
  }
}
