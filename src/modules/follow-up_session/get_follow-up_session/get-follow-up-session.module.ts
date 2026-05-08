import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { GetFollowUpSessionController } from "./get-follow-up-session.controller"
import { GetFollowUpSessionUseCase } from "./get-follow-up-session-use-case"

@Module({
  controllers: [GetFollowUpSessionController],
  imports: [AccessModule, UserModule, CohortModule, FollowUpSessionModule],
  providers: [
    {
      provide: UseCases.getFollowUpSession,
      useClass: GetFollowUpSessionUseCase,
    },
  ],
})
export class GetFollowUpSessionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetFollowUpSessionController)
  }
}
