import { IsEnum, IsString } from 'class-validator';
import { Role } from 'src/users/enums/role.enum';

export class RegisterDto {
  @IsString()
  username!: string;

  @IsString()
  password!: string;

  @IsEnum(Role)
  role!: string;
}
