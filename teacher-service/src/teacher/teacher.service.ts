import { Injectable, NotFoundException } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { CreateTeacherDto } from './dto/create-teacher.dto';
import { Teacher } from './schemas/teacher.schema';

@Injectable()
export class TeachersService {
  constructor(
    @InjectModel(Teacher.name)
    private readonly teacherModel: Model<Teacher>,
  ) {}

  create(dto: CreateTeacherDto) {
    return this.teacherModel.create(dto);
  }

  findAll() {
    return this.teacherModel.find();
  }

  async findById(id: string) {
    const teacher = await this.teacherModel.findById(id);

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    return teacher;
  }

  //   async update(id: string, dto: UpdateTeacherDto) {
  //     const teacher = await this.teacherModel.findByIdAndUpdate(id, dto, {
  //       new: true,
  //     });

  //     if (!teacher) {
  //       throw new NotFoundException('Teacher not found');
  //     }

  //     return teacher;
  //   }

  async delete(id: string) {
    const teacher = await this.teacherModel.findByIdAndDelete(id);

    if (!teacher) {
      throw new NotFoundException('Teacher not found');
    }

    return {
      message: 'Teacher deleted successfully',
    };
  }
}
