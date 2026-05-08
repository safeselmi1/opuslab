import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { SkillModule } from "../../skill/skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSkillController } from "./get-skill-metadata.controller"
import { GetSkillMetadataUseCase } from "./get-skill-metadata-use-case"

@Module({
  controllers: [CompletedSkillController],
  imports: [AccessModule, UserModule, SkillModule],
  providers: [
    {
      provide: UseCases.getSkillMetadata,
      useClass: GetSkillMetadataUseCase,
    },
  ],
})
export class GetSkillMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSkillController)
  }
}
