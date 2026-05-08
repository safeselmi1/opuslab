import { Type } from "class-transformer"
import { IsNotEmpty, IsString, ValidateNested } from "class-validator"
import { PositionValidator } from "src/common/position.validator"
import { Position } from "src/utils/types"

export class CreateQuizArgs {
  @IsNotEmpty()
  @IsString()
  defaultLanguage: string

  @IsNotEmpty()
  @IsString()
  label: string

  @IsNotEmpty()
  @IsString({ each: true })
  metaTags: Array<string>

  @IsNotEmpty()
  @Type(() => PositionValidator)
  @ValidateNested({ each: true })
  position: Position

  @IsNotEmpty()
  @IsString()
  slug: string
}
