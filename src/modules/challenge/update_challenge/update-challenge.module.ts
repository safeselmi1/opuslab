import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"
import { TranslatorModule } from "src/modules/translator/translator.module"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChallengeModule } from "../challenge.module"
import { UpdateChallengeController } from "./update-challenge.controller"
import { UpdateChallengeUseCase } from "./update-challenge-use-case"

@Module({
  controllers: [UpdateChallengeController],
  imports: [ChallengeModule, UserModule, AccessModule, TranslatorModule],
  providers: [
    { provide: UseCases.updateChallenge, useClass: UpdateChallengeUseCase },
  ],
})
export class UpdateChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(UpdateChallengeController)
  }
}
