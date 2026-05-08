import { IsNotEmpty, IsString } from "class-validator"

export class ConfirmEmailArgs {
  @IsNotEmpty()
  @IsString()
  confirmationCode: string
}
