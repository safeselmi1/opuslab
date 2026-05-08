import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EntityCreatedModule } from "../../graph/entity_created/entity-created.module"
import { UserModule } from "../../user/user.module"
import { SkillModule } from "../skill.module"
import { CreateSkillController } from "./create-skill.controller"
import { CreateSkillUseCase } from "./create-skill-use-case"

@Module({
  controllers: [CreateSkillController],
  imports: [AccessModule, UserModule, SkillModule, EntityCreatedModule],
  providers: [{ provide: UseCases.createSkill, useClass: CreateSkillUseCase }],
})
export class CreateSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateSkillController)
  }
}
