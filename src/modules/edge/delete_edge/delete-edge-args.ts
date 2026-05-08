import { IsMongoId, IsNotEmpty } from "class-validator"

export class DeleteEdgeArgs {
  @IsMongoId()
  @IsNotEmpty()
  source: string

  @IsMongoId()
  @IsNotEmpty()
  target: string
}
