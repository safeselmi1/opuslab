import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { InstructorExpelledFromCohortModule } from "../instructor_expelled_from_cohort/instructor-expelled-from-cohort.module"
import { ExpelCohortInstructorController } from "./expel-cohort-instructor.controller"
import { ExpelCohortInstructorUseCase } from "./expel-cohort-instructor-use-case"

@Module({
  controllers: [ExpelCohortInstructorController],
  imports: [
    AccessModule,
    UserModule,
    CohortInstructorModule,
    CohortModule,
    InstructorExpelledFromCohortModule,
  ],
  providers: [
    {
      provide: UseCases.expelCohortInstructor,
      useClass: ExpelCohortInstructorUseCase,
    },
  ],
})
export class ExpelCohortInstructorModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ExpelCohortInstructorController)
  }
}
