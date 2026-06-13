import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Role } from '../enums/role.enum';

export type UserDocument = User & Document;

@Schema({
  timestamps: true,
})
export class User {
  @Prop({
    required: true,
    unique: true,
  })
  username!: string;

  @Prop({
    required: true,
  })
  password!: string;

  @Prop({
    type: String,
    enum: Role,
    default: Role.STUDENT,
  })
  role!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
