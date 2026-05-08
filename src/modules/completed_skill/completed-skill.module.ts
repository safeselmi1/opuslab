import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedSkillSchema } from "../../../database/mongo/models/completed-skill"
import { CompletedSkillMapper } from "./config/completed-skill.mapper"
import { CompletedSkillRepo } from "./config/completed-skill.repo"

const completedSkillModel = MongooseModule.forFeature([
  { name: Models.completedSkills, schema: CompletedSkillSchema },
])

@Module({
  exports: [
    {
      provide: Mappers.completedSkill,
      useClass: CompletedSkillMapper,
    },
    {
      provide: Repos.completedSkill,
      useClass: CompletedSkillRepo,
    },
  ],
  imports: [completedSkillModel],
  providers: [
    {
      provide: Mappers.completedSkill,
      useClass: CompletedSkillMapper,
    },
    {
      provide: Repos.completedSkill,
      useClass: CompletedSkillRepo,
    },
  ],
})
export class CompletedSkillModule {}
