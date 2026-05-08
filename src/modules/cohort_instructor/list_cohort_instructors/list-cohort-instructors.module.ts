import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { ListCohortInstructorsController } from "./list-cohort-instructors.controller"
import { ListCohortInstructorsUseCase } from "./list-cohort-instructors-use-case"

@Module({
  controllers: [ListCohortInstructorsController],
  imports: [AccessModule, UserModule, CohortInstructorModule, CohortModule],
  providers: [
    {
      provide: UseCases.listCohortInstructors,
      useClass: ListCohortInstructorsUseCase,
    },
  ],
})
export class ListCohortInstructorsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListCohortInstructorsController)
  }
}
