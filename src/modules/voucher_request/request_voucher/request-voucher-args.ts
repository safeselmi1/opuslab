import { IsArray, IsMongoId, IsNotEmpty } from "class-validator"

export class RequestVoucherArgs {
  @IsArray()
  @IsMongoId({ each: true })
  @IsNotEmpty()
  paths: Array<string>
}
