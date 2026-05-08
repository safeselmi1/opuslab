import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { ListReviewChallengesController } from "./list-review-challenges.controller"
import { ListReviewChallengesUseCase } from "./list-review-challenges-use-case"

@Module({
  controllers: [ListReviewChallengesController],
  imports: [AccessModule, UserModule, ChallengeModule],
  providers: [
    {
      provide: UseCases.listReviewChallenges,
      useClass: ListReviewChallengesUseCase,
    },
  ],
})
export class ListReviewChallengesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListReviewChallengesController)
  }
}
