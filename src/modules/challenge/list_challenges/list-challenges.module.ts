import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { ChallengeModule } from "../challenge.module"
import { ListChallengesController } from "./list-challenges.controller"
import { ListChallengesUseCase } from "./list-challenges-use-case"

@Module({
  controllers: [ListChallengesController],
  imports: [ChallengeModule, UserModule, AccessModule],
  providers: [
    { provide: UseCases.listChallenges, useClass: ListChallengesUseCase },
  ],
})
export class ListChallengesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListChallengesController)
  }
}
