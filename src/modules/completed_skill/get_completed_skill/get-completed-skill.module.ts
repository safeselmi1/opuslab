import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { SkillModule } from "../../skill/skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSkillModule } from "../completed-skill.module"
import { CompletedSkillController } from "./get-completed-skill.controller"
import { GetCompletedSkillUseCase } from "./get-completed-skill-use-case"

@Module({
  controllers: [CompletedSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSkillModule,
    PathModule,
    PathItemModule,
    SkillModule,
  ],
  providers: [
    {
      provide: UseCases.getCompletedSkill,
      useClass: GetCompletedSkillUseCase,
    },
  ],
})
export class GetCompletedSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSkillController)
  }
}
