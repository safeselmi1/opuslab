import { IsDateString, IsNotEmpty } from "class-validator"

export class RescheduleAffectedCohortFollowUpSessionArgs {
  @IsDateString()
  @IsNotEmpty()
  endDate: Date

  @IsDateString()
  @IsNotEmpty()
  startDate: Date
}
