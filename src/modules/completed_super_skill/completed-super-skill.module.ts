import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { CompletedSuperSkillSchema } from "../../../database/mongo/models/completed-super-skill"
import { CompletedSuperSkillMapper } from "./config/completed-super-skill.mapper"
import { CompletedSuperSkillRepo } from "./config/completed-super-skill.repo"

const completedSuperSkillModel = MongooseModule.forFeature([
  {
    name: Models.completedSuperSkills,
    schema: CompletedSuperSkillSchema,
  },
])

@Module({
  exports: [
    {
      provide: Mappers.completedSuperSkill,
      useClass: CompletedSuperSkillMapper,
    },
    {
      provide: Repos.completedSuperSkill,
      useClass: CompletedSuperSkillRepo,
    },
  ],
  imports: [completedSuperSkillModel],
  providers: [
    {
      provide: Mappers.completedSuperSkill,
      useClass: CompletedSuperSkillMapper,
    },
    {
      provide: Repos.completedSuperSkill,
      useClass: CompletedSuperSkillRepo,
    },
  ],
})
export class CompletedSuperSkillModule {}
