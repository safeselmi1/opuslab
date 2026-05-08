import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CompletedCheckpointFeedbackModule } from "../../checkpoint_feedback/completed-checkpoint-feedback.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CohortInstructorModule } from "../../cohort_instructor/cohort-instructor.module"
import { CohortMemberModule } from "../../cohort_member/cohort-member.module"
import { CompletedCheckpointModule } from "../../completed_checkpoint/completed-checkpoint.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { NodeCompletedModule } from "../../completed_node/node_completed/node-completed.module"
import { MaterialModule } from "../../material/material.module"
import { MaterialSubmissionFeedbackModule } from "../../material_feedback/material-submission-feedback.module"
import { MaterialSubmissionModule } from "../../material_submission/material-submission.module"
import { UserModule } from "../../user/user.module"
import { SubmitMaterialFeedbackController } from "./submit-material-feedback.controller"
import { SubmitMaterialFeedbackUseCase } from "./submit-material-feedback-use-case"

@Module({
  controllers: [SubmitMaterialFeedbackController],
  imports: [
    AccessModule,
    UserModule,
    MaterialModule,
    CohortModule,
    CohortInstructorModule,
    CohortMemberModule,
    MaterialSubmissionModule,
    MaterialSubmissionFeedbackModule,
    CompletedNodeModule,
    CompletedCheckpointModule,
    NodeCompletedModule,
    CompletedCheckpointFeedbackModule,
  ],
  providers: [
    {
      provide: UseCases.submitMaterialFeedback,
      useClass: SubmitMaterialFeedbackUseCase,
    },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class SubmitMaterialFeedbackModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(SubmitMaterialFeedbackController)
  }
}
