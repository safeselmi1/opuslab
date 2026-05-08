import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortController } from "./get-affected-cohort.controller"
import { GetAffectedCohortUseCase } from "./get-affected-cohort-use-case"

@Module({
  controllers: [GetAffectedCohortController],
  imports: [AccessModule, UserModule, CohortModule, CohortInstructorModule],
  providers: [
    {
      provide: UseCases.getAffectedCohort,
      useClass: GetAffectedCohortUseCase,
    },
  ],
})
export class GetAffectedCohortModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortController)
  }
}
