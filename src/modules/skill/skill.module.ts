import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { Mappers, Models, Repos } from "src/utils/constants"

import { SkillSchema } from "../../../database/mongo/models/skill"
import { SkillMapper } from "./config/skill.mapper"
import { SkillRepo } from "./config/skills.repo"

const skillModel = MongooseModule.forFeature([
  { name: Models.skills, schema: SkillSchema },
])

@Module({
  exports: [
    { provide: Repos.skill, useClass: SkillRepo },
    { provide: Mappers.skill, useClass: SkillMapper },
  ],
  imports: [skillModel],
  providers: [
    { provide: Mappers.skill, useClass: SkillMapper },
    { provide: Repos.skill, useClass: SkillRepo },
  ],
})
export class SkillModule {}
