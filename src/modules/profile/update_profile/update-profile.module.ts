import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"
import { JwtMiddleware } from "src/common/jwt.middleware"
import { LoggedMiddleware } from "src/common/logged.middleware"
import { TranslatorModule } from "src/modules/translator/translator.module"
import { UseCases } from "src/utils/constants"

import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { UpdateProfileController } from "./update-profile.controllers"
import { UpdateProfileUseCase } from "./update-profile-use-case"

@Module({
  controllers: [UpdateProfileController],
  imports: [AccessModule, UserModule, TranslatorModule],
  providers: [
    { provide: UseCases.updateProfile, useClass: UpdateProfileUseCase },
  ],
})
export class UpdateProfileModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateProfileController)
  }
}
