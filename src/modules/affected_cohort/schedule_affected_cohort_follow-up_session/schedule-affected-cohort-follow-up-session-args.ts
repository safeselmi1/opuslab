import { Type } from "class-transformer"
import {
  IsDate,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
} from "class-validator"

class MaterialValidator {
  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  deadline: Date

  @IsMongoId()
  @IsNotEmpty()
  materialId: string
}

export class ScheduleAffectedCohortFollowUpSessionArgs {
  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  endDate: Date

  @IsOptional()
  @Type(() => MaterialValidator)
  material?: MaterialValidator

  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  startDate: Date

  @IsNotEmpty()
  @IsString()
  title: string
}
