import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { ListEnrolledChallengesController } from "./list-enrolled-challenges.controller"
import { ListEnrolledChallengesUseCase } from "./list-enrolled-challenges-use-case"

@Module({
  controllers: [ListEnrolledChallengesController],
  imports: [AccessModule, UserModule, EnrolledChallengeModule],
  providers: [
    {
      provide: UseCases.listEnrolledChallenges,
      useClass: ListEnrolledChallengesUseCase,
    },
  ],
})
export class ListEnrolledChallengesModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(ListEnrolledChallengesController)
  }
}
