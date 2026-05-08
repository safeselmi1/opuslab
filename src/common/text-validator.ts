import { IsNotEmpty, IsString } from "class-validator"

export class TextValidator {
  @IsNotEmpty()
  @IsString()
  content: string

  @IsNotEmpty()
  @IsString()
  language: string
}
