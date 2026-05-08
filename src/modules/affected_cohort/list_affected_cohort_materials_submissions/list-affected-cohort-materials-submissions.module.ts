import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { MaterialSubmissionModule } from "../../material_submission/material-submission.module"
import { UserModule } from "../../user/user.module"
import { ListAffectedCohortMaterialsSubmissionsController } from "./list-affected-cohort-materials-submissions.controller"
import { ListAffectedCohortMaterialsSubmissionsUseCase } from "./list-affected-cohort-materials-submissions-use-case"

@Module({
  controllers: [ListAffectedCohortMaterialsSubmissionsController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    MaterialSubmissionModule,
  ],
  providers: [
    {
      provide: UseCases.listAffectedCohortMaterialsSubmissions,
      useClass: ListAffectedCohortMaterialsSubmissionsUseCase,
    },
  ],
})
export class ListAffectedCohortMaterialsSubmissionsModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListAffectedCohortMaterialsSubmissionsController)
  }
}
