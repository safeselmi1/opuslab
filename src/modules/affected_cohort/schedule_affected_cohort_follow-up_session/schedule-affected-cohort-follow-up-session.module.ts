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
import { MaterialModule } from "../../material/material.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { ScheduleAffectedCohortFollowUpSessionController } from "./schedule-affected-cohort-follow-up-session.controller"
import { ScheduleAffectedCohortFollowUpSessionUseCase } from "./schedule-affected-cohort-follow-up-session-use-case"

@Module({
  controllers: [ScheduleAffectedCohortFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    FollowUpSessionModule,
    CohortInstructorModule,
    PathItemModule,
    MaterialModule,
    CohortMemberModule,
    EventModule,
    EventAttendeeModule,
  ],
  providers: [
    {
      provide: UseCases.scheduleAffectedCohortFollowUpSession,
      useClass: ScheduleAffectedCohortFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class ScheduleAffectedCohortFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ScheduleAffectedCohortFollowUpSessionController)
  }
}
