import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { ListCohortsController } from "./list-cohorts.controller"
import { ListCohortsUseCase } from "./list-cohorts-use-case"

@Module({
  controllers: [ListCohortsController],
  imports: [AccessModule, UserModule, CohortModule],
  providers: [
    {
      provide: UseCases.listCohorts,
      useClass: ListCohortsUseCase,
    },
  ],
})
export class ListCohortsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCohortsController)
  }
}
