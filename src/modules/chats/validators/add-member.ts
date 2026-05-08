import { IsMongoId, IsNotEmpty } from "class-validator"

export class AddMemberArgs {
  @IsMongoId()
  @IsNotEmpty()
  roomId: string

  @IsMongoId()
  @IsNotEmpty()
  userId: string
}
