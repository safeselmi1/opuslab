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

class HintValidator {
  @IsNotEmpty()
  @IsString()
  details: string

  @IsInt()
  @IsNotEmpty()
  requiredScore: number
}

export class CreateSubQuizArgs {
  @IsNotEmpty()
  @IsString()
  correctAnswerFeedback: string

  @IsInt({ each: true })
  @IsNotEmpty()
  correctOptions: Array<number>

  @IsNotEmpty()
  @IsString()
  defaultLanguage: string

  @IsInt()
  @IsNotEmpty()
  @Max(3)
  @Min(1)
  difficulty: number

  @IsInt()
  @IsNotEmpty()
  estimatedTime: number

  @IsNotEmpty()
  @IsString()
  headline: string

  @IsNotEmpty()
  @Type(() => HintValidator)
  @ValidateNested({ each: true })
  hints: Array<{
    details: string
    requiredScore: number
  }>

  @IsArray()
  @IsNotEmpty()
  @IsString({ each: true })
  metaTags: Array<string>

  @IsArray()
  @IsNotEmpty()
  @IsString({ each: true })
  options: Array<string>

  @IsInt()
  @IsOptional()
  score?: number

  @IsNotEmpty()
  @IsString()
  wrongAnswerFeedback: string
}
