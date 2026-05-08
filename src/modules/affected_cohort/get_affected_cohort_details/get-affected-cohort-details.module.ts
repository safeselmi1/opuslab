import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortDetailsController } from "./get-affected-cohort-details.controller"
import { GetAffectedCohortDetailsUseCase } from "./get-affected-cohort-details-use-case"

@Module({
  controllers: [GetAffectedCohortDetailsController],
  imports: [AccessModule, UserModule, CohortModule, CohortInstructorModule],
  providers: [
    {
      provide: UseCases.getAffectedCohortDetails,
      useClass: GetAffectedCohortDetailsUseCase,
    },
  ],
})
export class GetAffectedCohortDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortDetailsController)
  }
}
