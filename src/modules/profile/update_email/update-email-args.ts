import { IsEmail, IsNotEmpty, IsString } from "class-validator"

export class UpdateEmailArgs {
  @IsEmail()
  @IsNotEmpty()
  newEmail: string

  @IsNotEmpty()
  @IsString()
  userPassword: string
}
