import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IInstructorJoinedCohortEvent {
  instructorJoinedCohort(args: InstructorJoinedCohortArgs): Promise<void>
}

export type InstructorJoinedCohortArgs = {
  cohortId: string
  instructorId: string
}

@Injectable()
export class InstructorJoinedCohortEvent
  implements IInstructorJoinedCohortEvent
{
  constructor(
    @InjectQueue(Queues.instructorJoinedCohort)
    private readonly instructorJoinedCohortQueue: Queue,
  ) {}

  async instructorJoinedCohort(
    args: InstructorJoinedCohortArgs,
  ): Promise<void> {
    await this.instructorJoinedCohortQueue.add(
      Jobs.instructorJoinedCohort,
      args,
    )
  }
}
