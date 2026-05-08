import { IsNotEmpty, IsString } from "class-validator"

export class SubmitVoucherArgs {
  @IsNotEmpty()
  @IsString()
  code: string
}
