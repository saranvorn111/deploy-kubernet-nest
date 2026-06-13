import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Teacher, TeacherSchema } from './schemas/teacher.schema';
import { TeachersService } from './teacher.service';
import { TeachersController } from './teacher.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Teacher.name,
        schema: TeacherSchema,
      },
    ]),
  ],
  controllers: [TeachersController],
  providers: [TeachersService],
})
export class TeachersModule {}
