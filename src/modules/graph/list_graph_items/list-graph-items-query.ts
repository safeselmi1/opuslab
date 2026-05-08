import { IsIn, IsMongoId, IsOptional } from "class-validator"

export class ListGraphItemsQuery {
  @IsIn(["superSkills", "skills", "quizzes", "checkpoints"], {
    message:
      "entity type should be either superSkills, skills, quizzes or checkpoints",
  })
  @IsOptional()
  entityType?: string

  @IsMongoId()
  @IsOptional()
  neighborsOf?: string
}
