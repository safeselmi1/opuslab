import { IsIn, IsNotEmpty, IsString } from "class-validator"

export class ToggleAffectedCohortFollowUpSessionStatusArgs {
  @IsIn(["done", "canceled"])
  @IsNotEmpty()
  @IsString()
  status: "canceled" | "done"
}
