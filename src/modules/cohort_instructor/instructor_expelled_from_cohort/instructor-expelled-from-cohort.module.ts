import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { InstructorExpelledFromCohortConsumer } from "./instructor-expelled-from-cohort.consumer"
import { InstructorExpelledFromCohortEvent } from "./instructor-expelled-from-cohort.event"

const instructorExpelledFromCohortQueue = BullModule.registerQueue({
  name: Queues.instructorExpelledFromCohort,
})

@Module({
  exports: [
    {
      provide: Events.instructorExpelledFromCohort,
      useClass: InstructorExpelledFromCohortEvent,
    },
  ],
  imports: [
    instructorExpelledFromCohortQueue,
    CohortModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: Queues.instructorExpelledFromCohort,
      useClass: InstructorExpelledFromCohortConsumer,
    },
    {
      provide: Events.instructorExpelledFromCohort,
      useClass: InstructorExpelledFromCohortEvent,
    },
  ],
})
export class InstructorExpelledFromCohortModule {}
