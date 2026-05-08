import { Type } from "class-transformer"
import {
  IsArray,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from "class-validator"

import { MetaTagValidator } from "../../../common/meta-tag-validator"
import { TextValidator } from "../../../common/text-validator"
import { TextContent } from "../../../utils/types"

export class UpdateSuperSkillArgs {
  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  contentFileURL?: Array<TextContent>

  @IsOptional()
  @IsString()
  defaultLanguage?: string

  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  description?: Array<TextContent>

  @IsInt()
  @IsOptional()
  @Max(3)
  @Min(1)
  difficulty?: number

  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  label?: Array<TextContent>

  @IsArray()
  @IsOptional()
  @Type(() => MetaTagValidator)
  @ValidateNested({ each: true })
  metaTags?: Array<Array<TextContent>>

  @IsInt()
  @IsOptional()
  score?: number

  @IsOptional()
  @IsString()
  slug?: string
}
