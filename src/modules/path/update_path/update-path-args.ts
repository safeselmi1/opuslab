import { Type } from "class-transformer"
import {
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from "class-validator"
import { Category } from "src/utils/constants"

import { MetaTagValidator } from "../../../common/meta-tag-validator"
import { TextValidator } from "../../../common/text-validator"
import { TextContent } from "../../../utils/types"

export class UpdatePathArgs {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"], {
    message:
      "category should be either design, coding, digital_marketing or machine_learning",
  })
  @IsOptional()
  category?: Category

  @IsOptional()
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

  @IsOptional()
  @IsString()
  slug?: string
}
