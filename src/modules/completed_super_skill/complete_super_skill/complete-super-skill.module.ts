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
import { SuperSkillModule } from "../../super_skill/super-skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSuperSkillModule } from "../completed-super-skill.module"
import { CompleteSuperSkillController } from "./complete-super-skill.controller"
import { CompleteSuperSkillUseCase } from "./complete-super-skill-use-case"

@Module({
  controllers: [CompleteSuperSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSuperSkillModule,
    CompletedNodeModule,
    PathModule,
    PathItemModule,
    SuperSkillModule,
    NodeCompletedModule,
  ],
  providers: [
    {
      provide: UseCases.completeSuperSkill,
      useClass: CompleteSuperSkillUseCase,
    },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class CompleteSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompleteSuperSkillController)
  }
}
