import { IsNotEmpty, IsUrl } from "class-validator"

export class UploadChallengeArgs {
  @IsNotEmpty()
  @IsUrl()
  studentProjectURL: string
}
