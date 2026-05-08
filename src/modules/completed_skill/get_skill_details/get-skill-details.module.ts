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
import { CompletedSkillController } from "./get-skill-details.controller"
import { GetSkillDetailsUseCase } from "./get-skill-details-use-case"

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
      provide: UseCases.getSkillDetails,
      useClass: GetSkillDetailsUseCase,
    },
  ],
})
export class GetSkillDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSkillController)
  }
}
