import { Type } from "class-transformer"
import { IsDate, IsNotEmpty } from "class-validator"

export class RescheduleFollowUpSessionArgs {
  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  endDate: Date

  @IsDate()
  @IsNotEmpty()
  @Type(() => Date)
  startDate: Date
}
