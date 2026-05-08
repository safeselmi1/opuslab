import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { EntityCreatedModule } from "../../graph/entity_created/entity-created.module"
import { UserModule } from "../../user/user.module"
import { SuperSkillModule } from "../super-skill.module"
import { CreateSuperSkillController } from "./create-super-skill.controller"
import { CreateSuperSkillUseCase } from "./create-super-skill-use-case"

@Module({
  controllers: [CreateSuperSkillController],
  imports: [AccessModule, UserModule, SuperSkillModule, EntityCreatedModule],
  providers: [
    {
      provide: UseCases.createSuperSkill,
      useClass: CreateSuperSkillUseCase,
    },
  ],
})
export class CreateSuperSkillModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateSuperSkillController)
  }
}
