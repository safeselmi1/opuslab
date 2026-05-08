import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { FollowUpSessionModule } from "../follow-up-session.module"
import { ListFollowUpSessionsController } from "./list-follow-up-sessions.controller"
import { ListFollowUpSessionsUseCase } from "./list-follow-up-sessions-use-case"

@Module({
  controllers: [ListFollowUpSessionsController],
  imports: [CohortModule, FollowUpSessionModule, AccessModule, UserModule],
  providers: [
    {
      provide: UseCases.listFollowUpSessions,
      useClass: ListFollowUpSessionsUseCase,
    },
  ],
})
export class ListFollowUpSessionsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListFollowUpSessionsController)
  }
}
