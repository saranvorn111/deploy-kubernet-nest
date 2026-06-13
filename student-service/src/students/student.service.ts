import { Injectable, NotFoundException } from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Student } from './schemas/student.schema';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  constructor(
    @InjectModel(Student.name)
    private readonly studentModel: Model<Student>,
  ) {}

  create(dto: CreateStudentDto) {
    return this.studentModel.create(dto);
  }

  findAll() {
    return this.studentModel.find();
  }

  async findById(id: string) {
    const student = await this.studentModel.findById(id);

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return student;
  }

  //   async update(id: string, dto: UpdateStudentDto) {
  //     const student = await this.studentModel.findByIdAndUpdate(id, dto, {
  //       new: true,
  //     });

  //     if (!student) {
  //       throw new NotFoundException('Student not found');
  //     }

  //     return student;
  //   }

  async delete(id: string) {
    const student = await this.studentModel.findByIdAndDelete(id);

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    return {
      message: 'Student deleted successfully',
    };
  }
}
