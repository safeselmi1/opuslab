import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { GetEnrolledChallengeController } from "./get-enrolled-challenge.controller"
import { GetEnrolledChallengeUseCase } from "./get-enrolled-challenge-use-case"

@Module({
  controllers: [GetEnrolledChallengeController],
  imports: [AccessModule, UserModule, EnrolledChallengeModule, ChallengeModule],
  providers: [
    {
      provide: UseCases.getEnrolledChallenge,
      useClass: GetEnrolledChallengeUseCase,
    },
  ],
})
export class GetEnrolledChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetEnrolledChallengeController)
  }
}
