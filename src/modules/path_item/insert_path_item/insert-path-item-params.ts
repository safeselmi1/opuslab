import { IsMongoId, IsNotEmpty } from "class-validator"

export class InsertPathItemParams {
  @IsMongoId()
  @IsNotEmpty()
  nextItemId: string

  @IsMongoId()
  @IsNotEmpty()
  pathItemId: string
}
