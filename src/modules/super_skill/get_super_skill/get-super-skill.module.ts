import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { SuperSkillModule } from "../super-skill.module"
import { GetSuperSkillController } from "./get-super-skill.controller"
import { GetSuperSkillUseCase } from "./get-super-skill-use-case"

@Module({
  controllers: [GetSuperSkillController],
  imports: [AccessModule, UserModule, SuperSkillModule],
  providers: [
    {
      provide: UseCases.getSuperSkill,
      useClass: GetSuperSkillUseCase,
    },
  ],
})
export class GetSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetSuperSkillController)
  }
}
