import { IsOptional, IsString } from "class-validator"

export class RefreshArgs {
  @IsOptional()
  @IsString()
  refreshToken?: string
}
