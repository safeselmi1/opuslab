import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { CohortMemberSchema } from "../../../database/mongo/models/cohort-member"
import { Mappers, Models, Repos } from "../../utils/constants"
import { CohortMemberMapper } from "./config/cohort-member.mapper"
import { CohortMemberRepo } from "./config/cohort-member.repo"

const cohortMemberModel = MongooseModule.forFeature([
  { name: Models.cohortMembers, schema: CohortMemberSchema },
])

@Module({
  exports: [
    { provide: Repos.cohortMember, useClass: CohortMemberRepo },
    { provide: Mappers.cohortMember, useClass: CohortMemberMapper },
  ],
  imports: [cohortMemberModel],
  providers: [
    { provide: Repos.cohortMember, useClass: CohortMemberRepo },
    { provide: Mappers.cohortMember, useClass: CohortMemberMapper },
  ],
})
export class CohortMemberModule {}
