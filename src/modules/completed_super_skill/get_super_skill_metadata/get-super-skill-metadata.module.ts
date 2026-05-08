import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { SuperSkillModule } from "../../super_skill/super-skill.module"
import { UserModule } from "../../user/user.module"
import { CompletedSuperSkillController } from "./get-super-skill-metadata.controller"
import { GetSuperSkillMetadataUseCase } from "./get-super-skill-metadata-use-case"

@Module({
  controllers: [CompletedSuperSkillController],
  imports: [AccessModule, UserModule, SuperSkillModule],
  providers: [
    {
      provide: UseCases.getSuperSkillMetadata,
      useClass: GetSuperSkillMetadataUseCase,
    },
  ],
})
export class GetSuperSkillMetadataModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CompletedSuperSkillController)
  }
}
