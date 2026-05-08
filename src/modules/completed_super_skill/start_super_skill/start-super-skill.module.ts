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
import { SuperSkillModule } from "../../super_skill/super-skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSuperSkillModule } from "../completed-super-skill.module"
import { StartSuperSkillController } from "./start-super-skill.controller"
import { StartSuperSkillUseCase } from "./start-super-skill-use-case"

@Module({
  controllers: [StartSuperSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSuperSkillModule,
    CompletedNodeModule,
    PathModule,
    PathItemModule,
    SuperSkillModule,
    CohortModule,
    MaterialModule,
    FollowUpSessionModule,
  ],
  providers: [
    { provide: UseCases.startSuperSkill, useClass: StartSuperSkillUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class StartSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(StartSuperSkillController)
  }
}
