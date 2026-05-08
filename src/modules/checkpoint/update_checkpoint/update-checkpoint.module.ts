import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CheckpointModule } from "../checkpoint.module"
import { UpdateCheckpointController } from "./update-checkpoint.controller"
import { UpdateCheckpointUseCase } from "./update-checkpoint-use-case"

@Module({
  controllers: [UpdateCheckpointController],
  imports: [AccessModule, UserModule, CheckpointModule],
  providers: [
    {
      provide: UseCases.updateCheckpoint,
      useClass: UpdateCheckpointUseCase,
    },
  ],
})
export class UpdateCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateCheckpointController)
  }
}
