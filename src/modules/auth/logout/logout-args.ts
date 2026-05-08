import { IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator"

export class LogoutArgs {
  @IsNotEmpty()
  @IsString()
  accessToken: string

  @IsOptional()
  @IsString()
  refreshToken?: string

  @IsMongoId()
  @IsNotEmpty()
  userId: string
}
