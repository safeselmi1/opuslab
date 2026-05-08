import { IsMongoId, IsNotEmpty } from "class-validator"

export class CreateEdgeArgs {
  @IsMongoId()
  @IsNotEmpty()
  source: string

  @IsMongoId()
  @IsNotEmpty()
  target: string
}
