import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortsController } from "./list-affected-cohorts.controller"
import { ListAffectedCohortsUseCase } from "./list-affected-cohorts-use-case"

@Module({
  controllers: [ListAffectedCohortsController],
  imports: [AccessModule, UserModule, CohortModule, CohortInstructorModule],
  providers: [
    {
      provide: UseCases.listAffectedCohorts,
      useClass: ListAffectedCohortsUseCase,
    },
  ],
})
export class ListAffectedCohortsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortsController)
  }
}
