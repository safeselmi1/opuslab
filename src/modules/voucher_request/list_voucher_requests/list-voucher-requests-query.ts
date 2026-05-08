import { IsIn, IsOptional, IsString } from "class-validator"

export class ListVoucherRequestsQuery {
  @IsIn(["accepted", "denied", "pending"])
  @IsOptional()
  @IsString()
  status?: "accepted" | "denied" | "pending"
}
