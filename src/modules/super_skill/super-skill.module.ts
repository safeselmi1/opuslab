import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { SuperSkillSchema } from "../../../database/mongo/models/super-skill"
import { SuperSkillMapper } from "./config/super-skill.mapper"
import { SuperSkillRepo } from "./config/super-skill.repo"

const superSkillModel = MongooseModule.forFeature([
  { name: Models.superSkills, schema: SuperSkillSchema },
])

@Module({
  exports: [
    { provide: Repos.superSkill, useClass: SuperSkillRepo },
    { provide: Mappers.superSkill, useClass: SuperSkillMapper },
  ],
  imports: [superSkillModel],
  providers: [
    { provide: Repos.superSkill, useClass: SuperSkillRepo },
    { provide: Mappers.superSkill, useClass: SuperSkillMapper },
  ],
})
export class SuperSkillModule {}
