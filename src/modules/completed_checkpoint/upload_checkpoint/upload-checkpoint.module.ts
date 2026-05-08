import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { MaterialModule } from "../../material/material.module"
import { MaterialSubmissionFeedbackModule } from "../../material_feedback/material-submission-feedback.module"
import { MaterialSubmissionModule } from "../../material_submission/material-submission.module"
import { UserModule } from "../../user/user.module"
import { CompletedCheckpointModule } from "../completed-checkpoint.module"
import { UploadCheckpointController } from "./upload-checkpoint.controller"
import { UploadCheckpointUseCase } from "./upload-checkpoint-use-case"

@Module({
  controllers: [UploadCheckpointController],
  imports: [
    AccessModule,
    UserModule,
    CompletedNodeModule,
    CompletedCheckpointModule,
    CohortModule,
    MaterialModule,
    MaterialSubmissionModule,
    MaterialSubmissionFeedbackModule,
  ],
  providers: [
    { provide: UseCases.uploadCheckpoint, useClass: UploadCheckpointUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class UploadCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UploadCheckpointController)
  }
}
