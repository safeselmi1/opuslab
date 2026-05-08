import { IsMongoId, IsNotEmpty } from "class-validator"

export class SendMessageArgs {
  @IsMongoId()
  @IsNotEmpty()
  message: string

  @IsMongoId()
  @IsNotEmpty()
  roomId: string
}
