import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortInstructorsController } from "./list-affected-cohort-instructors.controller"
import { ListAffectedCohortInstructorsUseCase } from "./list-affected-cohort-instructors-use-case"

@Module({
  controllers: [ListAffectedCohortInstructorsController],
  imports: [AccessModule, UserModule, CohortModule, CohortInstructorModule],
  providers: [
    {
      provide: UseCases.listAffectedCohortInstructors,
      useClass: ListAffectedCohortInstructorsUseCase,
    },
  ],
})
export class ListAffectedCohortInstructorsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortInstructorsController)
  }
}
