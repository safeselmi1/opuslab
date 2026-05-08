import { Type } from "class-transformer"
import { IsArray, ValidateNested } from "class-validator"

import { TextValidator } from "./text-validator"

export class MetaTagValidator {
  @IsArray()
  @Type(() => TextValidator)
  @ValidateNested({ each: true })
  items: Array<Text>
}
