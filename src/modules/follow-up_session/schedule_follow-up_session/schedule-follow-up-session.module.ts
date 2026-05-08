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
import { MaterialModule } from "../../material/material.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { ScheduleFollowUpSessionController } from "./schedule-follow-up-session.controller"
import { ScheduleFollowUpSessionUseCase } from "./schedule-follow-up-session-use-case"

@Module({
  controllers: [ScheduleFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    FollowUpSessionModule,
    PathItemModule,
    MaterialModule,
    CohortMemberModule,
    EventModule,
    CohortInstructorModule,
    EventAttendeeModule,
  ],
  providers: [
    {
      provide: UseCases.scheduleFollowUpSession,
      useClass: ScheduleFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class ScheduleFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ScheduleFollowUpSessionController)
  }
}
