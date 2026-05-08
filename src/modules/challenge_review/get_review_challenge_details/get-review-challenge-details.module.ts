import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { GetReviewChallengeDetailsController } from "./get-review-challenge-details.controller"
import { GetReviewChallengeDetailsUseCase } from "./get-review-challenge-details-use-case"

@Module({
  controllers: [GetReviewChallengeDetailsController],
  imports: [AccessModule, UserModule, ChallengeModule],
  providers: [
    {
      provide: UseCases.getReviewChallengeDetails,
      useClass: GetReviewChallengeDetailsUseCase,
    },
  ],
})
export class GetReviewChallengeDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetReviewChallengeDetailsController)
  }
}
