import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EnrolledPathModule } from "../../enrolled_path/enrolled-path.module"
import { PathModule } from "../../path/path.module"
import { PathItemModule } from "../../path_item/path-item.module"
import { SuperSkillModule } from "../../super_skill/super-skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSuperSkillModule } from "../completed-super-skill.module"
import { CompletedSuperSkillController } from "./get-completed-super-skill.controller"
import { GetCompletedSuperSkillUseCase } from "./get-completed-super-skill-use-case"

@Module({
  controllers: [CompletedSuperSkillController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledPathModule,
    CompletedSuperSkillModule,
    PathModule,
    PathItemModule,
    SuperSkillModule,
  ],
  providers: [
    {
      provide: UseCases.getCompletedSuperSkill,
      useClass: GetCompletedSuperSkillUseCase,
    },
  ],
})
export class GetCompletedSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSuperSkillController)
  }
}
