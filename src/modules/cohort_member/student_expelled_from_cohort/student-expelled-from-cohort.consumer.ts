import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"

import { Jobs, Queues, Repos } from "../../../utils/constants"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortMemberRepo } from "../config/i-cohort-member.repo"
import { StudentExpelledFromCohortArgs } from "./student-expelled-from-cohort.event"

// TODO: send email to the expelled student
@Processor(Queues.studentExpelledFromCohort)
export class StudentExpelledFromCohortConsumer {
  constructor(
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
  ) {}

  @Process(Jobs.studentExpelledFromCohort)
  async studentExpelledFromCohort({
    data,
  }: Job<StudentExpelledFromCohortArgs>) {
    const existingCohort = await this.cohortRepo.getById(data.cohortId)

    if (existingCohort) {
      const existingCohortInstructor = await this.cohortMemberRepo.get({
        cohortId: data.cohortId,
        studentId: data.studentId,
      })

      if (!existingCohortInstructor) {
        const cohortInstructors = await this.cohortMemberRepo.listByCohortId(
          data.cohortId,
        )

        await this.cohortRepo.save({
          ...existingCohort,
          studentsCount: cohortInstructors.length,
          updatedAt: new Date(),
        })
      }
    }
  }
}
