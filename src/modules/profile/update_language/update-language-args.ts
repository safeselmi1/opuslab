import { IsIn, IsString } from "class-validator"

export class UpdateLanguageArgs {
  @IsIn(["en", "fr"])
  @IsString()
  preferredLanguage: string
}
