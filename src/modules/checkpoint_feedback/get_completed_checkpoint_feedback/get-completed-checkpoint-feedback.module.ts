import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CheckpointModule } from "../../checkpoint/checkpoint.module"
import { CompletedCheckpointModule } from "../../completed_checkpoint/completed-checkpoint.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { CompletedCheckpointFeedbackModule } from "../completed-checkpoint-feedback.module"
import { GetCompletedCheckpointFeedbackController } from "./get-completed-checkpoint-feedback.controller"
import { GetCompletedCheckpointFeedbackUseCase } from "./get-completed-checkpoint-feedback-use-case"

@Module({
  controllers: [GetCompletedCheckpointFeedbackController],
  imports: [
    AccessModule,
    UserModule,
    CompletedCheckpointFeedbackModule,
    EnrolledPathModule,
    CompletedCheckpointModule,
    PathModule,
    PathItemModule,
    CheckpointModule,
  ],
  providers: [
    {
      provide: UseCases.getCompletedCheckpointFeedback,
      useClass: GetCompletedCheckpointFeedbackUseCase,
    },
  ],
})
export class GetCompletedCheckpointFeedbackModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCompletedCheckpointFeedbackController)
  }
}
