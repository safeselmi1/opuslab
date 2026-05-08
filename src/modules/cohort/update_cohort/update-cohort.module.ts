import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { CohortModule } from "../cohort.module"
import { UpdateCohortController } from "./update-cohort.controller"
import { UpdateCohortUseCase } from "./update-cohort-use-case"

@Module({
  controllers: [UpdateCohortController],
  imports: [AccessModule, UserModule, CohortModule, PathModule],
  providers: [
    { provide: UseCases.updateCohort, useClass: UpdateCohortUseCase },
  ],
})
export class UpdateCohortModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateCohortController)
  }
}
