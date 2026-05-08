import { Process, Processor } from "@nestjs/bull"
import { Inject } from "@nestjs/common"
import { Job } from "bull"

import { Jobs, Queues, Repos } from "../../../utils/constants"
import { ICohortRepo } from "../../cohort/config/i-cohort.repo"
import { ICohortMemberRepo } from "../config/i-cohort-member.repo"
import { StudentJoinedCohortArgs } from "./student-joined-cohort.event"

// TODO: send email to the student
@Processor(Queues.studentJoinedCohort)
export class StudentJoinedCohortConsumer {
  constructor(
    @Inject(Repos.cohortMember)
    private readonly cohortMemberRepo: ICohortMemberRepo,
    @Inject(Repos.cohort) private readonly cohortRepo: ICohortRepo,
  ) {}

  @Process(Jobs.studentJoinedCohort)
  async studentJoinedCohort({ data }: Job<StudentJoinedCohortArgs>) {
    const existingCohort = await this.cohortRepo.getById(data.cohortId)

    if (existingCohort) {
      const existingCohortMember = await this.cohortMemberRepo.get({
        cohortId: data.cohortId,
        studentId: data.studentId,
      })

      if (existingCohortMember) {
        const cohortMembers = await this.cohortMemberRepo.listByCohortId(
          data.cohortId,
        )

        await this.cohortRepo.save({
          ...existingCohort,
          studentsCount: cohortMembers.length,
          updatedAt: new Date(),
        })
      }
    }
  }
}
