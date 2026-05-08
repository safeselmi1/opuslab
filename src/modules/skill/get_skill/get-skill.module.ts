import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { SkillModule } from "../skill.module"
import { GetSkillController } from "./get-skill.controller"
import { GetSkillUseCase } from "./get-skill-use-case"

@Module({
  controllers: [GetSkillController],
  imports: [AccessModule, UserModule, SkillModule],
  providers: [{ provide: UseCases.getSkill, useClass: GetSkillUseCase }],
})
export class GetSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetSkillController)
  }
}
