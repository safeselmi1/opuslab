import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { EventHub } from "../../../providers/event-hub"
import { Providers, UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { StatisticsModule } from "../../statistics/statistics.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { StartChallengeController } from "./start-challenge.controller"
import { StartChallengeUseCase } from "./start-challenge-use-case"

@Module({
  controllers: [StartChallengeController],
  imports: [
    AccessModule,
    UserModule,
    EnrolledChallengeModule,
    StatisticsModule,
    ChallengeModule,
  ],
  providers: [
    { provide: UseCases.startChallenge, useClass: StartChallengeUseCase },
    { provide: Providers.eventHub, useClass: EventHub },
  ],
})
export class StartChallengeModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(StartChallengeController)
  }
}
