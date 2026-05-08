import { IsIn, IsOptional } from "class-validator"
import { Category } from "src/utils/constants"

export class ListChallengesMetadataQuery {
  @IsIn(["design", "coding", "digital_marketing", "machine_learning"], {
    message:
      "category should be either design, coding, digital_marketing or machine_learning",
  })
  @IsOptional()
  category?: Category
}
