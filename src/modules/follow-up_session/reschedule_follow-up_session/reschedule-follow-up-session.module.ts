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
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { RescheduleFollowUpSessionController } from "./reschedule-follow-up-session.controller"
import { RescheduleFollowUpSessionUseCase } from "./reschedule-follow-up-session-use-case"

@Module({
  controllers: [RescheduleFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    FollowUpSessionModule,
    CohortModule,
    CohortMemberModule,
    CohortInstructorModule,
    EventAttendeeModule,
    EventModule,
  ],
  providers: [
    {
      provide: UseCases.rescheduleFollowUpSession,
      useClass: RescheduleFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class RescheduleFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RescheduleFollowUpSessionController)
  }
}
