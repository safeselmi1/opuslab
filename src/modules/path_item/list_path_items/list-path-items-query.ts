import { IsIn, IsOptional } from "class-validator"

export class ListPathItemsQuery {
  @IsIn(["superSkills", "skills", "quizzes", "checkpoints"], {
    message:
      "entity type should be either superSkills, skills, quizzes or checkpoints",
  })
  @IsOptional()
  entityType?: string
}
