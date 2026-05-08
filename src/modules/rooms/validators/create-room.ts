import {
  IsBoolean,
  IsMongoId,
  IsNotEmpty,
  IsString,
  IsUrl,
} from "class-validator"

export class CreatedRoomArgs {
  @IsBoolean()
  @IsNotEmpty()
  @IsNotEmpty()
  isPublic: boolean

  @IsNotEmpty()
  @IsString()
  label: string

  @IsNotEmpty()
  @IsUrl()
  roomAvatarURL: string

  @IsNotEmpty()
  @IsString()
  slug: string

  @IsMongoId()
  @IsNotEmpty()
  userId: string
}
