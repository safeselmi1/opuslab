import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { SuperSkillModule } from "../super-skill.module"
import { UpdateSuperSkillController } from "./update-super-skill.controller"
import { UpdateSuperSkillUseCase } from "./update-super-skill-use-case"

@Module({
  controllers: [UpdateSuperSkillController],
  imports: [AccessModule, UserModule, SuperSkillModule],
  providers: [
    { provide: UseCases.updateSuperSkill, useClass: UpdateSuperSkillUseCase },
  ],
})
export class UpdateSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateSuperSkillController)
  }
}
