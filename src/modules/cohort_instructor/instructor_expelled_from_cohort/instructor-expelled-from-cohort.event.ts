import { InjectQueue } from "@nestjs/bull"
import { Injectable } from "@nestjs/common"
import { Queue } from "bull"

import { Jobs, Queues } from "../../../utils/constants"

export interface IInstructorExpelledFromCohortEvent {
  instructorExpelledFromCohort(
    args: InstructorExpelledFromCohortArgs,
  ): Promise<void>
}

export type InstructorExpelledFromCohortArgs = {
  cohortId: string
  instructorId: string
}

@Injectable()
export class InstructorExpelledFromCohortEvent
  implements IInstructorExpelledFromCohortEvent
{
  constructor(
    @InjectQueue(Queues.instructorExpelledFromCohort)
    private readonly instructorExpelledFromCohortQueue: Queue,
  ) {}

  async instructorExpelledFromCohort(
    args: InstructorExpelledFromCohortArgs,
  ): Promise<void> {
    await this.instructorExpelledFromCohortQueue.add(
      Jobs.instructorExpelledFromCohort,
      args,
    )
  }
}
