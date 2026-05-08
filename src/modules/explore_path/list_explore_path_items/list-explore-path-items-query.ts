import { IsIn, IsOptional } from "class-validator"

import { TEntity } from "../../graph/config/graph.domain"

export class ListExplorePathItemsQuery {
  @IsIn(["superSkills", "skills", "quizzes", "checkpoints"], {
    message:
      "entity type should be either superSkills, skills, quizzes or checkpoints",
  })
  @IsOptional()
  entityType?: TEntity
}
