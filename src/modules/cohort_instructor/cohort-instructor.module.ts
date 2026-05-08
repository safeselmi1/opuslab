import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"

import {
  CohortInstructorModel,
  CohortInstructorSchema,
} from "../../../database/mongo/models/cohort-instructor"
import { Mappers, Models, Repos } from "../../utils/constants"
import { CohortInstructorMapper } from "./config/cohort-instructor.mapper"
import { CohortInstructorRepo } from "./config/cohort-instructor.repo"

const cohortInstructorModel = MongooseModule.forFeature([
  { name: Models.cohortInstructors, schema: CohortInstructorSchema },
])

@Module({
  exports: [
    { provide: Repos.cohortInstructor, useClass: CohortInstructorRepo },
    { provide: Mappers.cohortInstructor, useClass: CohortInstructorMapper },
  ],
  imports: [cohortInstructorModel],
  providers: [
    { provide: Repos.cohortInstructor, useClass: CohortInstructorRepo },
    { provide: Mappers.cohortInstructor, useClass: CohortInstructorMapper },
  ],
})
export class CohortInstructorModule {}
