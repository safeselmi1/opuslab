import { Type } from "class-transformer"
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from "class-validator"

import { MetaTagValidator } from "../../../common/meta-tag-validator"
import { TextValidator } from "../../../common/text-validator"
import { Hint, TextContent } from "../../../utils/types"

class HintValidator {
  @IsArray()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  details: Array<Text>

  @IsInt()
  @IsNotEmpty()
  requiredScore: number
}

export class OptionValidator {
  @IsArray()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  items: Array<Text>
}

export class UpdateSubQuizArgs {
  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  correctAnswerFeedback?: Array<TextContent>

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  correctOptions?: Array<number>

  @IsOptional()
  @IsString()
  defaultLanguage?: string

  @IsInt()
  @IsOptional()
  @Max(3)
  @Min(1)
  difficulty?: number

  @IsInt()
  @IsOptional()
  estimatedTime?: number

  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  headline?: Array<TextContent>

  @IsArray()
  @IsOptional()
  @Type(() => HintValidator)
  @ValidateNested({ each: true })
  hints?: Array<Hint>

  @IsArray()
  @IsOptional()
  @Type(() => MetaTagValidator)
  @ValidateNested({ each: true })
  metaTags?: Array<Array<TextContent>>

  @IsArray()
  @IsOptional()
  @Type(() => OptionValidator)
  @ValidateNested({ each: true })
  options?: Array<Array<TextContent>>

  @IsInt()
  @IsOptional()
  score?: number

  @IsArray()
  @IsOptional()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  wrongAnswerFeedback?: Array<TextContent>
}
