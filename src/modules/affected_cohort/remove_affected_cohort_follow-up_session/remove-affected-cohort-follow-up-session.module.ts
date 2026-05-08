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
import { UserModule } from "../../user/user.module"
import { RemoveAffectedCohortFollowUpSessionController } from "./remove-affected-cohort-follow-up-session.controller"
import { RemoveAffectedCohortFollowUpSessionUseCase } from "./remove-affected-cohort-follow-up-session-use-case"

@Module({
  controllers: [RemoveAffectedCohortFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    FollowUpSessionModule,
    MaterialModule,
    CohortMemberModule,
    EventModule,
    EventAttendeeModule,
  ],
  providers: [
    {
      provide: UseCases.removeAffectedCohortFollowUpSession,
      useClass: RemoveAffectedCohortFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class RemoveAffectedCohortFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RemoveAffectedCohortFollowUpSessionController)
  }
}
