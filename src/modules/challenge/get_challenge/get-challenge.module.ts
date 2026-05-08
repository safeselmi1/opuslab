import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChallengeModule } from "../challenge.module"
import { GetChallengeController } from "./get-challenge.controller"
import { GetChallengeUseCase } from "./get-challenge-use-case"

@Module({
  controllers: [GetChallengeController],
  imports: [ChallengeModule, UserModule, AccessModule],
  providers: [
    { provide: UseCases.getChallenge, useClass: GetChallengeUseCase },
  ],
})
export class GetChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetChallengeController)
  }
}
