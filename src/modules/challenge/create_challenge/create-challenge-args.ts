import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from "class-validator"
import { Category } from "src/utils/constants"

export class CreateChallengeArgs {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"], {
    message:
      "category should be either design, coding, digital_marketing or machine_learning",
  })
  @IsNotEmpty()
  category: Category

  @IsNotEmpty()
  @IsUrl()
  contentFileURL: string

  @IsNotEmpty()
  @IsString()
  @IsUrl()
  coverURL: string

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
  difficulty: number

  @IsNotEmpty()
  @IsString()
  label: string

  @IsNotEmpty()
  @IsString({ each: true })
  metaTags: Array<string>

  @IsInt()
  @IsOptional()
  requiredScore?: number

  @IsInt()
  @IsOptional()
  score?: number

  @IsNotEmpty()
  @IsString()
  slug: string
}
