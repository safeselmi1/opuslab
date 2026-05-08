import {
  IsEmail,
  IsIn,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from "class-validator"
import { Role } from "src/utils/constants"

export class CreateUserArgs {
  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsNotEmpty()
  @MaxLength(32)
  @MinLength(2)
  fullName: string

  @IsNotEmpty()
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minNumbers: 1,
    minSymbols: 1,
    minUppercase: 1,
  })
  password: string

  @IsIn([
    "admin",
    "content_creator",
    "instructor",
    "student",
    "sales",
    "event_manager",
  ])
  @IsNotEmpty()
  @IsString()
  targetRole: Role
}
