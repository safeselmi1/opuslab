import { IsMongoId, IsNotEmpty } from "class-validator"

export class CreatePathItemArgs {
  @IsMongoId()
  @IsNotEmpty()
  entityId: string
}
