import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { InstructorJoinedCohortConsumer } from "./instructor-joined-cohort.consumer"
import { InstructorJoinedCohortEvent } from "./instructor-joined-cohort.event"

const instructorJoinedCohortQueue = BullModule.registerQueue({
  name: Queues.instructorJoinedCohort,
})

@Module({
  exports: [
    {
      provide: Events.instructorJoinedCohort,
      useClass: InstructorJoinedCohortEvent,
    },
  ],
  imports: [instructorJoinedCohortQueue, CohortModule, CohortInstructorModule],
  providers: [
    {
      provide: Queues.instructorJoinedCohort,
      useClass: InstructorJoinedCohortConsumer,
    },
    {
      provide: Events.instructorJoinedCohort,
      useClass: InstructorJoinedCohortEvent,
    },
  ],
})
export class InstructorJoinedCohortModule {}
