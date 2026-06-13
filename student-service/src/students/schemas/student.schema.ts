import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument } from 'mongoose';

export type StudentDocument = HydratedDocument<Student>;

@Schema({
  timestamps: true,
})
export class Student {
  @Prop({
    required: true,
    unique: true,
  })
  studentId!: string;

  @Prop({
    required: true,
  })
  firstName!: string;

  @Prop({
    required: true,
  })
  lastName!: string;

  @Prop({
    required: true,
  })
  gender!: string;

  @Prop({
    required: true,
  })
  email!: string;

  @Prop()
  phone!: string;

  @Prop()
  address!: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);
