import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { EnrolledChallengeModule } from "../../enrolled_challenge/enrolled-challenge.module"
import { UserModule } from "../../user/user.module"
import { GetChallengeSubmissionController } from "./get-challenge-submission.controller"
import { GetChallengeSubmissionUseCase } from "./get-challenge-submission-use-case"

@Module({
  controllers: [GetChallengeSubmissionController],
  imports: [AccessModule, UserModule, ChallengeModule, EnrolledChallengeModule],
  providers: [
    {
      provide: UseCases.getChallengeSubmission,
      useClass: GetChallengeSubmissionUseCase,
    },
  ],
})
export class GetChallengeSubmissionModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetChallengeSubmissionController)
  }
}
