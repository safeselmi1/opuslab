import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortMemberModule } from "../cohort-member.module"
import { StudentExpelledFromCohortConsumer } from "./student-expelled-from-cohort.consumer"
import { StudentExpelledFromCohortEvent } from "./student-expelled-from-cohort.event"

const studentExpelledFromCohortQueue = BullModule.registerQueue({
  name: Queues.studentExpelledFromCohort,
})

@Module({
  exports: [
    {
      provide: Events.studentExpelledFromCohort,
      useClass: StudentExpelledFromCohortEvent,
    },
  ],
  imports: [studentExpelledFromCohortQueue, CohortModule, CohortMemberModule],
  providers: [
    {
      provide: Queues.studentExpelledFromCohort,
      useClass: StudentExpelledFromCohortConsumer,
    },
    {
      provide: Events.studentExpelledFromCohort,
      useClass: StudentExpelledFromCohortEvent,
    },
  ],
})
export class StudentExpelledFromCohortModule {}
