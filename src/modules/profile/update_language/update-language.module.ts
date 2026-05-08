import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"
import { JwtMiddleware } from "src/common/jwt.middleware"
import { LoggedMiddleware } from "src/common/logged.middleware"
import { TranslatorModule } from "src/modules/translator/translator.module"
import { UseCases } from "src/utils/constants"

import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { UpdateLanguageController } from "./update-language.controller"
import { UpdateLanguageUseCase } from "./update-language-use-case"

@Module({
  controllers: [UpdateLanguageController],
  imports: [AccessModule, UserModule, TranslatorModule],
  providers: [
    { provide: UseCases.updateLanguage, useClass: UpdateLanguageUseCase },
  ],
})
export class UpdateLanguageModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateLanguageController)
  }
}
