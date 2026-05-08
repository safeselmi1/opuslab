import { BullModule } from "@nestjs/bull"
import { Module } from "@nestjs/common"

import { Events, Queues } from "../../../utils/constants"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortMemberModule } from "../cohort-member.module"
import { StudentJoinedCohortConsumer } from "./student-joined-cohort.consumer"
import { StudentJoinedCohortEvent } from "./student-joined-cohort.event"

const studentJoinedCohortQueue = BullModule.registerQueue({
  name: Queues.studentJoinedCohort,
})

@Module({
  exports: [
    {
      provide: Events.studentJoinedCohort,
      useClass: StudentJoinedCohortEvent,
    },
  ],
  imports: [studentJoinedCohortQueue, CohortModule, CohortMemberModule],
  providers: [
    {
      provide: Queues.studentJoinedCohort,
      useClass: StudentJoinedCohortConsumer,
    },
    {
      provide: Events.studentJoinedCohort,
      useClass: StudentJoinedCohortEvent,
    },
  ],
})
export class StudentJoinedCohortModule {}
