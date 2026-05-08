import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { GetCohortController } from "./get-cohort.controller"
import { GetCohortUseCase } from "./get-cohort-use-case"

@Module({
  controllers: [GetCohortController],
  imports: [AccessModule, UserModule, CohortModule],
  providers: [{ provide: UseCases.getCohort, useClass: GetCohortUseCase }],
})
export class GetCohortDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCohortController)
  }
}
