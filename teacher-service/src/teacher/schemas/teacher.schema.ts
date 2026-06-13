import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import { HydratedDocument } from 'mongoose';

export type TeacherDocument = HydratedDocument<Teacher>;

@Schema({
  timestamps: true,
})
export class Teacher {
  @Prop({
    required: true,
    unique: true,
  })
  teacherId!: string;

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

export const TeacherSchema = SchemaFactory.createForClass(Teacher);
