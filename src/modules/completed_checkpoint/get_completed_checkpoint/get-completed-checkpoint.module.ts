import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CheckpointModule } from "../../checkpoint/checkpoint.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { CompletedCheckpointModule } from "../completed-checkpoint.module"
import { CompletedCheckpointController } from "./get-completed-checkpoint.controller"
import { GetCompletedCheckpointUseCase } from "./get-completed-checkpoint-use-case"

@Module({
  controllers: [CompletedCheckpointController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedCheckpointModule,
    PathModule,
    PathItemModule,
    CheckpointModule,
  ],
  providers: [
    {
      provide: UseCases.getCompletedCheckpoint,
      useClass: GetCompletedCheckpointUseCase,
    },
  ],
})
export class GetCompletedCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedCheckpointController)
  }
}
