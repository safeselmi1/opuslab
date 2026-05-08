import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { UserModule } from "../../user/user.module"
import { CohortInstructorModule } from "../cohort-instructor.module"
import { InstructorJoinedCohortModule } from "../instructor_joined_cohort/instructor-joined-cohort.module"
import { AddCohortInstructorController } from "./add-cohort-instructor.controller"
import { AddCohortInstructorUseCase } from "./add-cohort-instructor-use-case"

@Module({
  controllers: [AddCohortInstructorController],
  imports: [
    AccessModule,
    UserModule,
    CohortInstructorModule,
    CohortModule,
    InstructorJoinedCohortModule,
  ],
  providers: [
    {
      provide: UseCases.addCohortInstructor,
      useClass: AddCohortInstructorUseCase,
    },
  ],
})
export class AddCohortInstructorModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(AddCohortInstructorController)
  }
}
