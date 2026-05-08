import { IsNotEmpty, IsNumber, IsUrl } from "class-validator"

export class RateChallengeArgs {
  @IsNotEmpty()
  @IsUrl()
  feedbackDocumentURL: string

  @IsNotEmpty()
  @IsNumber()
  rate: number
}
