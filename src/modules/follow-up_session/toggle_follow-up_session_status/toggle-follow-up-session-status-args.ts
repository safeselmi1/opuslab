import { IsIn, IsNotEmpty, IsString } from "class-validator"

export class ToggleFollowUpSessionStatusArgs {
  @IsIn(["done", "canceled"])
  @IsNotEmpty()
  @IsString()
  status: "canceled" | "done"
}
