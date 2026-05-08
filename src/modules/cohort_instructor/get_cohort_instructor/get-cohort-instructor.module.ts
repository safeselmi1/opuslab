import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { GetCohortInstructorController } from "./get-cohort-instructor.controller"
import { GetCohortInstructorUseCase } from "./get-cohort-instructor-use-case"

@Module({
  controllers: [GetCohortInstructorController],
  imports: [AccessModule, UserModule, CohortInstructorModule, CohortModule],
  providers: [
    {
      provide: UseCases.getCohortInstructor,
      useClass: GetCohortInstructorUseCase,
    },
  ],
})
export class GetCohortInstructorModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCohortInstructorController)
  }
}
