import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"

import { Jobs, Queues, Repos } from "../../../utils/constants"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortInstructorRepo } from "../config/i-cohort-instructor.repo"
import { InstructorExpelledFromCohortArgs } from "./instructor-expelled-from-cohort.event"

// TODO: send email to the expelled instructor
@Processor(Queues.instructorExpelledFromCohort)
export class InstructorExpelledFromCohortConsumer {
  constructor(
    @Inject(Repos.cohortInstructor)
    private readonly cohortInstructorRepo: ICohortInstructorRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
  ) {}

  @Process(Jobs.instructorExpelledFromCohort)
  async instructorExpelledFromCohort({
    data,
  }: Job<InstructorExpelledFromCohortArgs>) {
    const existingCohort = await this.cohortRepo.getById(data.cohortId)

    if (existingCohort) {
      const existingCohortInstructor = await this.cohortInstructorRepo.get({
        cohortId: data.cohortId,
        instructorId: data.instructorId,
      })

      if (!existingCohortInstructor) {
        const cohortInstructors =
          await this.cohortInstructorRepo.listByCohortId(data.cohortId)

        await this.cohortRepo.save({
          ...existingCohort,
          instructorsCount: cohortInstructors.length,
          updatedAt: new Date(),
        })
      }
    }
  }
}
