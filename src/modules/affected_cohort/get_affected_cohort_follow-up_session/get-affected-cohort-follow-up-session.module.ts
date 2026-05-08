import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortFollowUpSessionController } from "./get-affected-cohort-follow-up-session.controller"
import { GetAffectedCohortFollowUpSessionUseCase } from "./get-affected-cohort-follow-up-session-use-case"

@Module({
  controllers: [GetAffectedCohortFollowUpSessionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    FollowUpSessionModule,
    CohortInstructorModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortFollowUpSession,
      useClass: GetAffectedCohortFollowUpSessionUseCase,
    },
  ],
})
export class GetAffectedCohortFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortFollowUpSessionController)
  }
}
