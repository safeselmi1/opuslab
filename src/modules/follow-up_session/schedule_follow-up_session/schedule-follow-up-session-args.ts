import { Type } from "class-transformer"
import {
  IsDateString,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from "class-validator"

class MaterialValidator {
  @IsDateString()
  @IsNotEmpty()
  deadline: Date

  @IsMongoId()
  @IsNotEmpty()
  materialId: string
}

export class ScheduleFollowUpSessionArgs {
  @IsDateString()
  @IsNotEmpty()
  endDate: Date

  @IsOptional()
  @Type(() => MaterialValidator)
  @ValidateNested()
  material?: MaterialValidator

  @IsDateString()
  @IsNotEmpty()
  startDate: Date

  @IsNotEmpty()
  @IsString()
  title: string
}
