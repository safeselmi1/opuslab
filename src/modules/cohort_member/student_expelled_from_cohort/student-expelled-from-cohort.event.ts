import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IStudentExpelledFromCohortEvent {
  studentExpelledFromCohort(args: StudentExpelledFromCohortArgs): Promise<void>
}

export type StudentExpelledFromCohortArgs = {
  cohortId: string
  studentId: string
}

@Injectable()
export class StudentExpelledFromCohortEvent
  implements IStudentExpelledFromCohortEvent
{
  constructor(
    @InjectQueue(Queues.studentExpelledFromCohort)
    private readonly studentExpelledFromCohortQueue: Queue,
  ) {}

  async studentExpelledFromCohort(
    args: StudentExpelledFromCohortArgs,
  ): Promise<void> {
    await this.studentExpelledFromCohortQueue.add(
      Jobs.studentExpelledFromCohort,
      args,
    )
  }
}
