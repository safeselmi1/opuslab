import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { EventModule } from "../../event/event.module"
import { EventAttendeeModule } from "../../event_attendee/event-attendee.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { UserModule } from "../../user/user.module"
import { RescheduleAffectedCohortFollowUpSessionController } from "./reschedule-affected-cohort-follow-up-session.controller"
import { RescheduleAffectedCohortFollowUpSessionUseCase } from "./reschedule-affected-cohort-follow-up-session-use-case"

@Module({
  controllers: [RescheduleAffectedCohortFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortInstructorModule,
    FollowUpSessionModule,
    CohortModule,
    CohortMemberModule,
    EventModule,
    EventAttendeeModule,
  ],
  providers: [
    {
      provide: UseCases.rescheduleAffectedCohortFollowUpSession,
      useClass: RescheduleAffectedCohortFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class RescheduleAffectedCohortFollowUpSessionModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RescheduleAffectedCohortFollowUpSessionController)
  }
}
