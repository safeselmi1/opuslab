import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { GoogleCalendar } from "../../../providers/google-calendar"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EventModule } from "../../event/event.module"
import { EventAttendeeModule } from "../../event_attendee/event-attendee.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { DeleteCohortController } from "./delete-cohort.controller"
import { DeleteCohortUseCase } from "./delete-cohort-use-case"

@Module({
  controllers: [DeleteCohortController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    EventModule,
    EventAttendeeModule,
    FollowUpSessionModule,
  ],
  providers: [
    {
      provide: UseCases.deleteCohort,
      useClass: DeleteCohortUseCase,
    },
    {
      provide: Providers.googleCalendar,
      useClass: GoogleCalendar,
    },
  ],
})
export class DeleteCohortModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(DeleteCohortController)
  }
}
