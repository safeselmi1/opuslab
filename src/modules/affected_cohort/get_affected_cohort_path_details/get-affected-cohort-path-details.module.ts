import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { PathModule } from "../../path/path.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortPathDetailsController } from "./get-affected-cohort-path-details.controller"
import { GetAffectedCohortPathDetailsUseCase } from "./get-affected-cohort-path-details-use-case"

@Module({
  controllers: [GetAffectedCohortPathDetailsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    PathModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortPathDetails,
      useClass: GetAffectedCohortPathDetailsUseCase,
    },
  ],
})
export class GetAffectedCohortPathDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortPathDetailsController)
  }
}
