import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { UserModule } from "../../user/user.module"
import { ToggleAffectedCohortFollowUpSessionStatusController } from "./toggle-affected-cohort-follow-up-session-status.controller"
import { ToggleAffectedCohortFollowUpSessionStatusUseCase } from "./toggle-affected-cohort-follow-up-session-status-use-case"

@Module({
  controllers: [ToggleAffectedCohortFollowUpSessionStatusController],
  imports: [
    FollowUpSessionModule,
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: UseCases.toggleAffectedCohortFollowUpSessionStatus,
      useClass: ToggleAffectedCohortFollowUpSessionStatusUseCase,
    },
  ],
})
export class ToggleAffectedCohortFollowUpSessionStatusModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ToggleAffectedCohortFollowUpSessionStatusController)
  }
}
