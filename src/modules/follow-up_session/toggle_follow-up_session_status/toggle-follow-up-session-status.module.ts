import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { ToggleFollowUpSessionStatusController } from "./toggle-follow-up-session-status.controller"
import { ToggleFollowUpSessionStatusUseCase } from "./toggle-follow-up-session-status-use-case"

@Module({
  controllers: [ToggleFollowUpSessionStatusController],
  imports: [FollowUpSessionModule, AccessModule, UserModule, CohortModule],
  providers: [
    {
      provide: UseCases.toggleFollowUpSessionStatus,
      useClass: ToggleFollowUpSessionStatusUseCase,
    },
  ],
})
export class ToggleFollowUpSessionStatusModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ToggleFollowUpSessionStatusController)
  }
}
