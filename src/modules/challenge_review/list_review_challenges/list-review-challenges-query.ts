import { IsIn, IsOptional } from "class-validator"

import { Category } from "../../../utils/constants"

export class ListReviewChallengeQuery {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"], {
    message:
      "category should be either design, coding, digital_marketing or machine_learning",
  })
  @IsOptional()
  category?: Category
}
