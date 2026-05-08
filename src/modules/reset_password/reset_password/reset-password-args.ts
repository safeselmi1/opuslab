import { IsEmail, IsInt, IsNotEmpty, IsStrongPassword } from "class-validator"

export class ResetPasswordArgs {
  @IsInt()
  @IsNotEmpty()
  code: number

  @IsEmail()
  @IsNotEmpty()
  email: string

  @IsNotEmpty()
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
      minUppercase: 1,
    },
    {
      message:
        "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.",
    },
  )
  newPassword: string
}
