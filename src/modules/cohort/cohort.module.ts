import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import { CohortSchema } from "../../../database/mongo/models/cohort"
import { Mappers, Models, Repos } from "../../utils/constants"
import { CohortMapper } from "./config/cohort.mapper"
import { CohortRepo } from "./config/cohort.repo"

const cohortModel = MongooseModule.forFeature([
  { name: Models.cohorts, schema: CohortSchema },
])

@Module({
  exports: [
    { provide: Repos.cohort, useClass: CohortRepo },
    { provide: Mappers.cohort, useClass: CohortMapper },
  ],
  imports: [cohortModel],
  providers: [
    { provide: Repos.cohort, useClass: CohortRepo },
    { provide: Mappers.cohort, useClass: CohortMapper },
  ],
})
export class CohortModule {}
