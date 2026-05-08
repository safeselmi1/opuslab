import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { SkillModule } from "../skill.module"
import { UpdateSkillController } from "./update-skill.controller"
import { UpdateSkillUseCase } from "./update-skill-use-case"

@Module({
  controllers: [UpdateSkillController],
  imports: [AccessModule, UserModule, SkillModule],
  providers: [{ provide: UseCases.updateSkill, useClass: UpdateSkillUseCase }],
})
export class UpdateSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateSkillController)
  }
}
