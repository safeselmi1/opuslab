import { IsEmail, IsNotEmpty } from "class-validator"

export class RequestResetPasswordArgs {
  @IsEmail()
  @IsNotEmpty()
  userEmail: string
}
