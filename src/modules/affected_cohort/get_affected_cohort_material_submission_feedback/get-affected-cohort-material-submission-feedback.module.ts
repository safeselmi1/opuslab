import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { MaterialModule } from "../../material/material.module"
import { MaterialSubmissionFeedbackModule } from "../../material_feedback/material-submission-feedback.module"
import { MaterialSubmissionModule } from "../../material_submission/material-submission.module"
import { UserModule } from "../../user/user.module"
import { GetAffectedCohortMaterialSubmissionFeedbackController } from "./get-affected-cohort-material-submission-feedback.controller"
import { GetAffectedCohortMaterialSubmissionFeedbackUseCase } from "./get-affected-cohort-material-submission-feedback-use-case"

@Module({
  controllers: [GetAffectedCohortMaterialSubmissionFeedbackController],
  imports: [
    AccessModule,
    UserModule,
    CohortModule,
    MaterialModule,
    MaterialSubmissionFeedbackModule,
    CohortInstructorModule,
    CohortMemberModule,
    MaterialSubmissionModule,
  ],
  providers: [
    {
      provide: UseCases.getAffectedCohortMaterialSubmissionFeedback,
      useClass: GetAffectedCohortMaterialSubmissionFeedbackUseCase,
    },
  ],
})
export class GetAffectedCohortMaterialSubmissionFeedbackModule
  implements NestModule
{
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetAffectedCohortMaterialSubmissionFeedbackController)
  }
}
