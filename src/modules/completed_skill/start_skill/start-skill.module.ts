import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { CohortModule } from "../../cohort/cohort.module"
import { CompletedNodeModule } from "../../completed_node/completed-node.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { FollowUpSessionModule } from "../../follow-up_session/follow-up-session.module"
import { MaterialModule } from "../../material/material.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { SkillModule } from "../../skill/skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSkillModule } from "../completed-skill.module"
import { StartSkillController } from "./start-skill.controller"
import { StartSkillUseCase } from "./start-skill-use-case"

@Module({
  controllers: [StartSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSkillModule,
    CompletedNodeModule,
    PathModule,
    PathItemModule,
    SkillModule,
    CohortModule,
    FollowUpSessionModule,
    MaterialModule,
  ],
  providers: [
    { provide: UseCases.startSkill, useClass: StartSkillUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class StartSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(StartSkillController)
  }
}
