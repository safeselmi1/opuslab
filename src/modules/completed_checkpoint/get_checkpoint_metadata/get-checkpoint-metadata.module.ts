import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CheckpointModule } from "../../checkpoint/checkpoint.module"
import { UserModule } from "../../user/user.module"
import { CompletedCheckpointController } from "./get-checkpoint-metadata.controller"
import { GetCheckpointMetadataUseCase } from "./get-checkpoint-metadata-use-case"

@Module({
  controllers: [CompletedCheckpointController],
  imports: [AccessModule, UserModule, CheckpointModule],
  providers: [
    {
      provide: UseCases.getCheckpointMetadata,
      useClass: GetCheckpointMetadataUseCase,
    },
  ],
})
export class GetCheckpointMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedCheckpointController)
  }
}
