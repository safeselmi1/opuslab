import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IStudentJoinedCohortEvent {
  studentJoinedCohort(args: StudentJoinedCohortArgs): Promise<void>
}

export type StudentJoinedCohortArgs = {
  cohortId: string
  studentId: string
}

@Injectable()
export class StudentJoinedCohortEvent implements IStudentJoinedCohortEvent {
  constructor(
    @InjectQueue(Queues.studentJoinedCohort)
    private readonly studentJoinedCohortQueue: Queue,
  ) {}

  async studentJoinedCohort(args: StudentJoinedCohortArgs): Promise<void> {
    await this.studentJoinedCohortQueue.add(Jobs.studentJoinedCohort, args)
  }
}
