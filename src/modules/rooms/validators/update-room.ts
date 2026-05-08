import {
  IsBoolean,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
} from "class-validator"

export class UpdateRoomArgs {
  @IsBoolean()
  @IsOptional()
  isPublic?: boolean

  @IsOptional()
  @IsString()
  label?: string

  @IsOptional()
  @IsUrl()
  roomAvatarURL?: string

  @IsMongoId()
  @IsNotEmpty()
  userId: string
}
