import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CheckpointModule } from "../../checkpoint/checkpoint.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { MaterialModule } from "../../material/material.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { UserModule } from "../../user/user.module"
import { CompletedCheckpointModule } from "../completed-checkpoint.module"
import { StartCheckpointController } from "./start-checkpoint.controller"
import { StartCheckpointUseCase } from "./start-checkpoint-use-case"

@Module({
  controllers: [StartCheckpointController],
  imports: [
    AccessModule,
    UserModule,
    PathModule,
    CheckpointModule,
    EnrolledPathModule,
    PathItemModule,
    CompletedNodeModule,
    CompletedCheckpointModule,
    CohortModule,
    FollowUpSessionModule,
    MaterialModule,
  ],
  providers: [
    { provide: UseCases.startCheckpoint, useClass: StartCheckpointUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class StartCheckpointModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(StartCheckpointController)
  }
}
