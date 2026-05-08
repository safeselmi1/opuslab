import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { NodeCompletedModule } from "../../completed_node/node_completed/node-completed.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { SkillModule } from "../../skill/skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSkillModule } from "../completed-skill.module"
import { CompletedSkillController } from "./complete-skill.controller"
import { CompleteSkillUseCase } from "./complete-skill-use-case"

@Module({
  controllers: [CompletedSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSkillModule,
    CompletedNodeModule,
    PathModule,
    PathItemModule,
    SkillModule,
    NodeCompletedModule,
  ],
  providers: [
    {
      provide: UseCases.completeSkill,
      useClass: CompleteSkillUseCase,
    },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class CompleteSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSkillController)
  }
}
