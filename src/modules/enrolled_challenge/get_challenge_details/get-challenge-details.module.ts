import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common"

import { JwtMiddleware } from "../../../common/jwt.middleware"
import { LoggedMiddleware } from "../../../common/logged.middleware"
import { UseCases } from "../../../utils/constants"
import { AccessModule } from "../../access/access.module"
import { ChallengeModule } from "../../challenge/challenge.module"
import { UserModule } from "../../user/user.module"
import { EnrolledChallengeModule } from "../enrolled-challenge.module"
import { GetChallengeDetailsController } from "./get-challenge-details.controller"
import { GetChallengeDetailsUseCase } from "./get-challenge-details-use-case"

@Module({
  controllers: [GetChallengeDetailsController],
  imports: [AccessModule, UserModule, EnrolledChallengeModule, ChallengeModule],
  providers: [
    {
      provide: UseCases.getChallengeDetails,
      useClass: GetChallengeDetailsUseCase,
    },
  ],
})
export class GetChallengeDetailsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtMiddleware, LoggedMiddleware)
      .forRoutes(GetChallengeDetailsController)
  }
}
