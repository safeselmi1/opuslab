import { Type } from "class-transformer"
import { IsArray, IsOptional, IsString, ValidateNested } from "class-validator"

import { MetaTagValidator } from "../../../common/meta-tag-validator"
import { TextValidator } from "../../../common/text-validator"
import { TextContent } from "../../../utils/types"

export class UpdateQuizArgs {
  @IsOptional()
  @IsString()
  defaultLanguage?: string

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
