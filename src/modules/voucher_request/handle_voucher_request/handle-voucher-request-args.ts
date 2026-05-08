import { IsIn, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class HandleVoucherRequestArgs {
  @IsOptional()
  @IsString()
  reason?: string

  @IsIn(["accepted", "denied"])
  @IsNotEmpty()
  status: "accepted" | "denied"
}
