import { IsIn, IsNotEmpty, IsString, IsUrl } from "class-validator"
import { Category } from "src/utils/constants"

export class CreatePathArgs {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"])
  @IsNotEmpty()
  category: Category

  @IsNotEmpty()
  @IsUrl()
  coverURL: string

  @IsNotEmpty()
  @IsString()
  defaultLanguage: string

  @IsNotEmpty()
  @IsString()
  description: string

  @IsNotEmpty()
  @IsString()
  label: string

  @IsNotEmpty()
  @IsString({ each: true })
  metaTags: Array<string>

  @IsNotEmpty()
  @IsString()
  slug: string
}
