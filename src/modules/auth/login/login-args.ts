import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class LoginArgs {
  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsNotEmpty()
  @IsString()
  password: string
}
