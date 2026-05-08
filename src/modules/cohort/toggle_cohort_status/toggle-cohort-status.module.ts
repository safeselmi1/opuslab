import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { ToggleCohortStatusController } from "./toggle-cohort-status.controller"
import { ToggleCohortStatusUseCase } from "./toggle-cohort-status-use-case"

@Module({
  controllers: [ToggleCohortStatusController],
  imports: [AccessModule, UserModule, CohortModule],
  providers: [
    {
      provide: UseCases.toggleCohortStatus,
      useClass: ToggleCohortStatusUseCase,
    },
  ],
})
export class ToggleCohortStatusModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ToggleCohortStatusController)
  }
}
