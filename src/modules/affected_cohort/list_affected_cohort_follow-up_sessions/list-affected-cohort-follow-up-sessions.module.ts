import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortFollowUpSessionsController } from "./list-affected-cohort-follow-up-sessions.controller"
import { ListAffectedCohortFollowUpSessionsUseCase } from "./list-affected-cohort-follow-up-sessions-use-case"

@Module({
  controllers: [ListAffectedCohortFollowUpSessionsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    FollowUpSessionModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortFollowUpSessions,
      useClass: ListAffectedCohortFollowUpSessionsUseCase,
    },
  ],
})
export class ListAffectedCohortFollowUpSessionsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortFollowUpSessionsController)
  }
}
