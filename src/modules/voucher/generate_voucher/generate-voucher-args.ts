import { IsArray, IsMongoId, IsNotEmpty } from "class-validator"

export class GenerateVoucherArgs {
  @IsArray()
  @IsMongoId({ each: true })
  @IsNotEmpty()
  paths: Array<string>

  @IsMongoId()
  @IsNotEmpty()
  studentId: string
}
