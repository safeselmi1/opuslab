import { IsNotEmpty, IsUrl } from "class-validator"

export class UploadCheckpointArgs {
  @IsNotEmpty()
  @IsUrl({}, { each: true })
  submission: Array<string>
}
