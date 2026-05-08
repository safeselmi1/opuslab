import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChallengeModule } from "../challenge.module"
import { CreateChallengeController } from "./create-challenge.controller"
import { CreateChallengeUseCase } from "./create-challenge-use-case"

@Module({
  controllers: [CreateChallengeController],
  imports: [ChallengeModule, UserModule, AccessModule],
  providers: [
    { provide: UseCases.createChallenge, useClass: CreateChallengeUseCase },
  ],
})
export class CreateChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(CreateChallengeController)
  }
}
