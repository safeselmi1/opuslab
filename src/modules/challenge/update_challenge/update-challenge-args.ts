import { Type } from "class-transformer"
import {
  IsArray,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  ValidateNested,
} from "class-validator"
import { Category } from "src/utils/constants"

import { MetaTagValidator } from "../../../common/meta-tag-validator"
import { TextValidator } from "../../../common/text-validator"
import { TextContent } from "../../../utils/types"

export class UpdateChallengeArgs {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"], {
    message:
      "category should be either design, coding, digital_marketing or machine_learning",
  })
  @IsOptional()
  category?: Category

  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  contentFileURL?: Array<TextContent>

  @IsOptional()
  @IsString()
  @IsUrl()
  coverURL?: string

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
  requiredScore?: number

  @IsInt()
  @IsOptional()
  score?: number

  @IsOptional()
  @IsString()
  slug?: string
}
