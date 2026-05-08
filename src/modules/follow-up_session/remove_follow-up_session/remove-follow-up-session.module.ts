import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { EventModule } from "../../event/event.module"
import { EventAttendeeModule } from "../../event_attendee/event-attendee.module"
import { MaterialModule } from "../../material/material.module"
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { RemoveFollowUpSessionController } from "./remove-follow-up-session.controller"
import { RemoveFollowUpSessionUseCase } from "./remove-follow-up-session-use-case"

@Module({
  controllers: [RemoveFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    FollowUpSessionModule,
    MaterialModule,
    EventModule,
    CohortInstructorModule,
    EventAttendeeModule,
  ],
  providers: [
    {
      provide: UseCases.removeFollowUpSession,
      useClass: RemoveFollowUpSessionUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class RemoveFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(RemoveFollowUpSessionController)
  }
}
