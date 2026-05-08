import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { MaterialModule } from "../../material/material.module"
import { MaterialSubmissionModule } from "../../material_submission/material-submission.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortStudentMaterialSubmissionController } from "./get-affected-cohort-student-material-submission.controller"
import { GetAffectedCohortStudentMaterialSubmissionUseCase } from "./get-affected-cohort-student-material-submission-use-case"

@Module({
  controllers: [GetAffectedCohortStudentMaterialSubmissionController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
    MaterialSubmissionModule,
    MaterialModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortStudentMaterialSubmission,
      useClass: GetAffectedCohortStudentMaterialSubmissionUseCase,
    },
  ],
})
export class GetAffectedCohortStudentMaterialSubmissionModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortStudentMaterialSubmissionController)
  }
}
