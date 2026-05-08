import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EntityCreatedModule } from "../../graph/entity_created/entity-created.module"
import { UserModule } from "../../user/user.module"
import { CheckpointModule } from "../checkpoint.module"
import { CreateCheckpointController } from "./create-checkpoint.controller"
import { CreateCheckpointUseCase } from "./create-checkpoint-use-case"

@Module({
  controllers: [CreateCheckpointController],
  imports: [AccessModule, UserModule, CheckpointModule, EntityCreatedModule],
  providers: [
    {
      provide: UseCases.createCheckpoint,
      useClass: CreateCheckpointUseCase,
    },
  ],
})
export class CreateCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateCheckpointController)
  }
}
