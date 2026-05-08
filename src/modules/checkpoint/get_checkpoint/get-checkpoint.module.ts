import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { CheckpointModule } from "../checkpoint.module"
import { GetCheckpointController } from "./get-checkpoint.controller"
import { GetCheckpointUseCase } from "./get-checkpoint-use-case"

@Module({
  controllers: [GetCheckpointController],
  imports: [AccessModule, UserModule, CheckpointModule],
  providers: [
    {
      provide: UseCases.getCheckpoint,
      useClass: GetCheckpointUseCase,
    },
  ],
})
export class GetCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetCheckpointController)
  }
}
