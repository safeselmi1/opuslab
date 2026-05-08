import { Type } from "class-transformer"
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  ValidateNested,
} from "class-validator"
import { PositionValidator } from "src/common/position.validator"
import { Position } from "src/utils/types"

export class CreateSuperSkillArgs {
  @IsNotEmpty()
  @IsUrl()
  contentFileURL: string

  @IsNotEmpty()
  @IsString()
  defaultLanguage: string

  @IsNotEmpty()
  @IsString()
  description: string

  @IsInt()
  @IsOptional()
  @Max(3)
  @Min(1)
  difficulty?: number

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

  @IsInt()
  @IsOptional()
  score?: number

  @IsNotEmpty()
  @IsString()
  slug: string
}
